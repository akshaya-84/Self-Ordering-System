// import React, { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
// import { OrdersContext } from "../../Context/Context.Component";
import './Customer.StylePage.css'


const CustomerBillReceipt = () => {
  // Retrieve selected items from localStorage (or default to an empty array if null)
  const selectedItems = JSON.parse(localStorage.getItem("selectedItems")) || [];

  // Get table number from the URL parameters
  const { tableNumber } = useParams();
  console.log("Table Number:", tableNumber);

  const navigate = useNavigate();
  // const { addOrder } = useContext(OrdersContext); // Access order management context

  // Calculate the total bill amount based on selected items
  const totalAmount = selectedItems.reduce(
    (total, item) => total + item.count * item.price,
    0
  );

  // Function to handle order placement
  const handleOrder = () => {
    // Prevent order placement if no items are selected
    if (selectedItems.length === 0) {
      alert("Please select items before ordering!");
      return;
    }

    // Create a new order object
    const order = {
      id: Date.now(), // Unique order ID based on timestamp
      tableNumber: tableNumber,
      items: selectedItems,
      totalAmount,
      status: "Pending",
    };

    // Retrieve existing orders from localStorage (if any)
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const updatedOrders = [...existingOrders, order];

    // Save updated orders list to localStorage
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    // Notify the user that the order has been placed
    alert("Order placed successfully!");

    // Clear selected items from localStorage after placing the order
    localStorage.removeItem("selectedItems");

    // Redirect to the home page (where QR code selection is available)
    navigate("/");
  };

  return (
    <section className="billreceipt">
      {/* Section heading */}
      <h2>Bill Receipt</h2>

      {/* Display table number */}
      <p>
        Table Number: <span>{tableNumber}</span>
      </p>

      {/* Display the list of ordered items */}
      <ul className="order-list">
        <div className="list-head">
          <li>Item Name</li>
          <li className="quantity-head">Quantity</li>
          <li>Price</li>
        </div>

        {/* Map through selected items and display them */}
        {selectedItems.map((item) => (
          <li key={item.id} className="order-item">
            <div className="food-name">{item.foodName}</div>
            <div className="quantity">
              <span>x</span> <span>{item.count}</span>
            </div>
            <div className="price">
              <span>=</span> <span>₹{item.count * item.price}</span>
            </div>
          </li>
        ))}
      </ul>

      {/* Display total bill amount */}
      <h3>Total = ₹{totalAmount}</h3>

      {/* Order placement button */}
      <button onClick={handleOrder}>Order Now</button>
    </section>
  );
};

export default CustomerBillReceipt;
