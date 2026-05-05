import React, { useState, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { MenuFoodItems } from "../Pages/MenuFoodItems";
import "./Customer.StylePage.css";

const categories = ["All", "Tiffins", "Veg", "Non-Veg", "Snacks", "Drinks"];

const CustomerFoodItemsPage = () => {
  const [counts, setCounts] = useState({});
  const [addedToCart, setAddedToCart] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef(null);
  const navigate = useNavigate();

  const { tableNumber } = useParams();
  const validTableNumber = tableNumber ? tableNumber.trim() : null;

  if (!validTableNumber) return <p>Invalid table number</p>;

  // -----------------------
  // CART FUNCTIONS
  // -----------------------

  const increment = (id) => {
    setCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));

    setAddedToCart((prev) => ({
      ...prev,
      [id]: true,
    }));
  };

  const decrement = (id) => {
    setCounts((prev) => {
      const newCount = Math.max((prev[id] || 0) - 1, 0);
      return { ...prev, [id]: newCount };
    });
  };

  const removeItemCompletely = (id) => {
    setCounts((prev) => ({ ...prev, [id]: 0 }));
    setAddedToCart((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  // -----------------------
  // SPEAK FUNCTION
  // -----------------------

  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    window.speechSynthesis.speak(speech);
  };

  // -----------------------
  // VOICE PROCESSOR
  // -----------------------

  const processVoiceCommand = (speech) => {
    speech = speech.toLowerCase();

    // BILL / CHECKOUT
    if (speech.includes("bill") || speech.includes("checkout")) {
      navigateToBillHandle();
      speak("Proceeding to checkout");
      return;
    }

    // PREVIEW CART
    if (speech.includes("preview") || speech.includes("show items")) {
      const selectedItems = MenuFoodItems.filter(
        (item) => counts[item.id] > 0
      );
      if (selectedItems.length === 0) {
        speak("Your cart is empty");
      } else {
        speak("You have selected items in cart");
      }
      return;
    }

    // REMOVE ITEM
    if (speech.includes("remove")) {
      const item = MenuFoodItems.find((food) =>
        speech.includes(food.foodName.toLowerCase())
      );

      if (item) {
        removeItemCompletely(item.id);
        speak(`${item.foodName} removed from cart`);
      } else {
        speak("Item not found");
      }
      return;
    }

    // ADD / ORDER ITEM
    const matchedItem = MenuFoodItems.find((item) =>
      speech.includes(item.foodName.toLowerCase())
    );

    if (matchedItem) {
      increment(matchedItem.id);
      speak(`${matchedItem.foodName} added to cart`);
      return;
    }

    speak("Sorry, I did not understand");
  };

  // -----------------------
  // START VOICE SYSTEM
  // -----------------------

  const startVoiceOrdering = () => {
    if (isListening) return;

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.start();
    setIsListening(true);

    speak("Voice ordering activated. Please tell your order.");

    recognition.onresult = (event) => {
      const speechText =
        event.results[0][0].transcript.toLowerCase();
      console.log("You said:", speechText);
      processVoiceCommand(speechText);
    };

    recognition.onerror = (event) => {
      console.log("Speech recognition error:", event.error);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  };

  // -----------------------
  // BILL NAVIGATION
  // -----------------------

  const selectedItems = MenuFoodItems.filter((item) => counts[item.id] > 0).map(
    (item) => ({
      ...item,
      count: counts[item.id],
    })
  );

  const navigateToBillHandle = () => {
    if (selectedItems.length === 0) {
      speak("Please select at least one item before checkout");
      return;
    }

    localStorage.setItem("selectedItems", JSON.stringify(selectedItems));
    navigate(`/bill-receipt/${tableNumber}`);
  };

  // -----------------------
  // FILTER
  // -----------------------

  const filteredItems = MenuFoodItems.filter(
    (item) =>
      selectedCategory === "All" || item.category === selectedCategory
  );

  // -----------------------
  // UI
  // -----------------------

  return (
    <section id="food-items-container">
      <div className="heading">
        <h2>
          <span>Table {tableNumber}</span> - Menu
        </h2>
        <button>
          <Link to="/">Back to home</Link>
        </button>
      </div>

      <button
        onClick={startVoiceOrdering}
        style={{
          background: isListening ? "green" : "#ff9800",
          color: "white",
          padding: "10px",
          margin: "10px",
          border: "none",
          borderRadius: "5px",
        }}
      >
        🎤 {isListening ? "Listening..." : "Order by Voice"}
      </button>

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

      <ul>
        {filteredItems.map((item) => {
          const count = counts[item.id] || 0;

          return (
            <li key={item.id}>
              <img src={item.image} alt="menuimage" />

              <div>
                <p className="para">{item.paragraph}</p>
                <p className="para2">
                  <span>{item.foodName}</span>
                  <span className="price">₹{item.price}</span>
                </p>
              </div>

              {count === 0 ? (
                <button
                  className="add-to-cart-btn"
                  onClick={() => increment(item.id)}
                >
                  Add To Cart
                </button>
              ) : (
                <div className="uninary-btns">
                  <button onClick={() => decrement(item.id)}>-</button>
                  {count}
                  <button onClick={() => increment(item.id)}>+</button>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <button onClick={navigateToBillHandle}>
        Proceed to Checkout
      </button>
    </section>
  );
};

export default CustomerFoodItemsPage;