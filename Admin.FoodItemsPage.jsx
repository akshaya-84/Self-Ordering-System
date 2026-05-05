import React from "react";
import "./Admin.StylePage.css";

const AdminFoodItemsPage = ({foodData}) => {
  return (
    <section id="food-items-container">
       <ul className="admin-food-items">
        {foodData && foodData.length > 0 ? (
          foodData.map((item) => (
            <li key={item.id}>
              <img src={item.image} alt="menuimage" />
              <div>
                <p className="para2">
                  <span>{item.foodName}</span>
                </p>
                <p className="para">{item.paragraph}</p>
                <p className="para2">
                  <span className="price">₹{item.price}</span>
                </p>
              </div>
            </li>
          ))
        ) : (
          <p>No food items available</p>
        )}
      </ul>
    </section>
  );
};

export default AdminFoodItemsPage;
