import React, { useEffect, useState } from "react";
import AcceptedOrdersPage from "./AcceptedOrderPage";
import AdminHomePage from "./Admin.HomePage";

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [acceptedOrders, setAcceptedOrders] = useState([]);

  useEffect(() => {
    try {
      const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
      setOrders(storedOrders);
    } catch (error) {
      console.error("Error parsing orders from localStorage", error);
      setOrders([]); // Prevents undefined issues
    }

    try {
      const storedAcceptedOrders =
        JSON.parse(localStorage.getItem("acceptedOrders")) || [];
      setAcceptedOrders(storedAcceptedOrders);
    } catch (error) {
      console.error("Error parsing accepted orders from localStorage", error);
      setAcceptedOrders([]);
    }
  }, []);

  const acceptOrder = (orderId) => {
    const orderToAccept = orders.find((order) => order.id === orderId);
    if (!orderToAccept || !orderToAccept.tableNumber) {
      console.error(`Order with ID ${orderId} is missing tableNumber.`);
      return;
    }

    const updatedOrders = orders.filter((order) => order.id !== orderId);
    const updatedAcceptedOrders = [
      ...acceptedOrders,
      { ...orderToAccept, status: "Accepted" },
    ];

    setOrders(updatedOrders);
    setAcceptedOrders(updatedAcceptedOrders);

    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    localStorage.setItem(
      "acceptedOrders",
      JSON.stringify(updatedAcceptedOrders)
    );
  };

  const rejectOrder = (orderId) => {
    const updatedOrders = orders.filter((order) => order.id !== orderId);
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  return (
   <>
   <AdminHomePage/>
    <div className="order-container">
      <h2>Admin Orders</h2>
      {orders.length === 0 ? (
        <p>No orders available</p>
      ) : (
        <div className="orders">
          {orders.map((order) => (
            <div
              key={order.id}
              style={{
                border: "1px solid black",
                padding: "10px",
                margin: "10px",
              }}
            >
              <h3>Table Number: {order.tableNumber || "Unknown"}</h3>{" "}
              {/* Ensure it's defined */}
              <p>
                <strong>Order ID:</strong> {order.id || "N/A"}
              </p>
              <p>
                <strong>Status:</strong> {order.status || "Pending"}
              </p>
              <ul>
                {order.items?.map((item) => (
                  <li key={item.id}>
                    {item.foodName} x {item.count}
                  </li>
                ))}
              </ul>
              <p>
                <strong>Total Amount:</strong> ₹{order.totalAmount || 0}
              </p>
              <div className="btn-promises">
                <button
                  className="accepted"
                  onClick={() => acceptOrder(order.id)}
                >
                  Accept
                </button>
                <button
                  className="rejected"
                  onClick={() => rejectOrder(order.id)}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AcceptedOrdersPage acceptedOrders={acceptedOrders} />
    </div>
   </>
  );
};

export default AdminOrdersPage;
