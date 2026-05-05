import React, { useEffect, useState } from "react";

const AcceptedOrdersPage = () => {
  const [acceptedOrders, setAcceptedOrders] = useState([]);

  useEffect(() => {
    const storedAcceptedOrders = localStorage.getItem("acceptedOrders");

    if (storedAcceptedOrders) {
      try {
        setAcceptedOrders(JSON.parse(storedAcceptedOrders));
      } catch (error) {
        console.error("Error parsing accepted orders", error);
        setAcceptedOrders([]);
      }
    }
  }, []);

  // ❌ Cancel Order Function
  const cancelOrder = (orderId) => {
    const updatedOrders = acceptedOrders.filter(
      (order) => order.id !== orderId
    );

    setAcceptedOrders(updatedOrders);
    localStorage.setItem("acceptedOrders", JSON.stringify(updatedOrders));
  };

  return (
    <div className="accepetence-page">
      <h2>Accepted Orders</h2>
      {acceptedOrders.length === 0 ? (
        <p>No accepted orders available</p>
      ) : (
        <div className="accepted-order">
          {acceptedOrders.map((order) => (
            <div
              className="acceptence"
              key={order.id}
              style={{
                border: "1px solid green",
                padding: "10px",
                margin: "10px",
              }}
            >
              <h3>Table Number: {order.tableNumber}</h3>
              <p>
                <strong>Order ID:</strong> {order.id}
              </p>
              <p>
                <strong>Status:</strong> {order.status}
              </p>
              <ul>
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.foodName} x {item.count}
                  </li>
                ))}
              </ul>
              <p>
                <strong>Total Amount:</strong> ₹{order.totalAmount}
              </p>
              <button
                className="btn-right"
                onClick={() => cancelOrder(order.id)}
              >
                Cancel
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AcceptedOrdersPage;
