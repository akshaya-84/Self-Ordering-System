import React, { useState } from "react";
import AdminHomePage from "./Admin.HomePage";
import { MenuFoodItems } from "../Pages/MenuFoodItems";
import AdminFoodItemsPage from "./Admin.FoodItemsPage";

const categories = ["All", "Tiffins", "Veg", "Non-Veg", "Snacks", "Drinks"];

const AdminManageFoodPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("");

  const filteredItems = MenuFoodItems.filter(
    (item) => selectedCategory === "All" || item.category === selectedCategory
  );

  return (
    <section className="admin-foodpage">
      <AdminHomePage />
      <div className="manage-food">
        <div className="addfood">
          <h2>Add Food Item</h2>
          <form>
            <div>
              <label>Image</label>
              <input type="file" name="upload" id="upload" />
            </div>
            <div>
              <label>Item Name</label>
              <input type="text" name="foodname" id="foodname" />
            </div>
            <div>
              <label>Category</label>
              <select className="select-data">
                <option value="">Category</option>
                <option value="Veg">Veg</option>
                <option value="NonVeg">Non-Veg</option>
                <option value="Snacks">Snacks</option>
              </select>
            </div>
            <div>
              <label>Description</label>
              <textarea name="description" id="description"></textarea>
            </div>
            <div>
              <label>Price</label>
              <input type="number" name="number" id="number" />
            </div>
            <button type="submit">Add</button>
          </form>
        </div>

        {/* Categories */}
        <div className="categories">
          <h2>-- Select Your Favorite Dish --</h2>
          <div className="category-filter">
            {categories.map((category) => (
              <button
                key={category}
                className={selectedCategory === category ? "active" : ""}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Display filtered food items */}
      {selectedCategory && (
        <div className="food-details">
          {/* <h3>{selectedCategory} Items</h3> */}
          <AdminFoodItemsPage foodData={filteredItems} />
        </div>
      )}
    </section>
  );
};

export default AdminManageFoodPage;
