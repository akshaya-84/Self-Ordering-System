import React, { useState, useEffect } from "react";
import "./Admin.StylePage.css";
import AdminHomePage from "./Admin.HomePage";

const AdminTablePage = () => {
  const [orders, setOrders] = useState([]); // Store all orders
  const [acceptedOrders, setAcceptedOrders] = useState([]); // Store accepted orders
  const [selectedTable, setSelectedTable] = useState(null); // Store clicked table
  const [selectedTableOrders, setSelectedTableOrders] = useState([]); // Orders for selected table
  const [tableMessage, setTableMessage] = useState(""); // Status message for selected table

  useEffect(() => {
    // Fetch orders (pending orders)
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];

    // Fetch accepted orders
    const existingAcceptedOrders =
      JSON.parse(localStorage.getItem("acceptedOrders")) || [];

    setOrders(existingOrders);
    setAcceptedOrders(existingAcceptedOrders);
  }, []);

  const getTableStatus = (tableNumber) => {
    const tableOrders = [...orders, ...acceptedOrders].filter(
      (order) => Number(order.tableNumber) === tableNumber
    );

    if (tableOrders.some((order) => order.status === "Accepted")) {
      return "booked"; // 🔴 Order accepted → Red
    } else if (tableOrders.length > 0) {
      return "pending"; // 🟡 Order placed but not accepted → Yellow
    }
    return "available"; // 🟢 No orders → Green
  };

  const handleTableClick = (tableNumber) => {
    const filteredOrders = [...orders, ...acceptedOrders].filter(
      (order) => Number(order.tableNumber) === tableNumber
    );
    setSelectedTable(tableNumber);
    setSelectedTableOrders(filteredOrders);

    // Set status message
    if (filteredOrders.some((order) => order.status === "Accepted")) {
      setTableMessage("Order Accepted ✅");
    } else if (filteredOrders.length > 0) {
      setTableMessage("Pending: Waiting for Admin Approval ⏳");
    } else {
      setTableMessage("Available 🟢");
    }
  };

  return (
    <>
      <AdminHomePage />
    <section className="admin-table-container">
      <div className="table-list">
        <h2>Table Availability</h2>
        <ul>
          {[1, 2, 3, 4, 5, 6].map((tableNumber) => (
            <li
              key={tableNumber}
              className={`table ${getTableStatus(tableNumber)}`}
              onClick={() => handleTableClick(tableNumber)}
            >
              Table {tableNumber}
            </li>
          ))}
        </ul>
      </div>

      {selectedTable && (
        <div className={`order-list ${getTableStatus(selectedTable)}`}>
          <h3>Orders for Table {selectedTable}</h3>
          <p className="table-status">{tableMessage}</p>

          {selectedTableOrders.length > 0 ? (
            <ul>
              {selectedTableOrders.map((order) => (
                <li key={order.id}>
                  <strong>Order ID:</strong> {order.id} <br />
                  <strong>Status:</strong> {order.status} <br />
                  <strong>Total:</strong> ₹{order.totalAmount} <br />
                  <strong>Items:</strong>
                  <ul>
                    {order.items.map((item) => (
                      <li key={item.id}>
                        {item.foodName} - {item.count} x ₹{item.price}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          ) : (
            <p>No orders for this table.</p>
          )}
        </div>
      )}
    </section>
    </>
  );
};

export default AdminTablePage;
