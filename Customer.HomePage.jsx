import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import QRCodeGenration from "./QRCodeGenerator.Page"; // Importing QR Code generation component
import './Customer.StylePage.css'

// Pages
// import AboutPage from "../Pages/AboutPage";

// import logo from '../../Assets/logo.png'; // Importing logo image

import { TiArrowSortedDown } from "react-icons/ti"; // Importing dropdown icon component
import NavbarPage from "../Pages/NavbarPage";
import AboutPage from "../Pages/AboutPage";
import Services from "../Pages/Services";
import ContactPage from "../Pages/ContactPage";
import FooterPage from "../Pages/FooterPage";

const CustomerHomePage = () =>{

  const navigate = useNavigate(); // Hook for navigation
  const tableNumbers = [1, 2, 3, 4, 5]; // List of available table numbers
  const [selectedTable, setSelectedTable] = useState(null); // State to store selected table

  // Function to handle QR code scan (simulated navigation to menu page)
  const handleScanQRCode = (tableNumber) => {
    if (!tableNumber) return;
    navigate(`/menu/${tableNumber}`);
  };
  return (
    // Main container for homepage styling
   <section className="home-customer">
    <div id="homepage-container">
     <NavbarPage/>

      {/* Main content section */}
      <div className="home-content">
        <h2>Welcome to <span> Self-Ordering System</span></h2>

        {/* Dropdown selection for table numbers */}
        <div className="scan-div">
          <div className="left">
            <label htmlFor="tableSelect">
              Select a Table:
              <select
                id="tableSelect"
                onChange={(e) => setSelectedTable(Number(e.target.value))}
                value={selectedTable || ""}
              >
                <option value="" disabled>
                  Choose a table
                </option>
                {tableNumbers.map((tableNumber) => (
                  <option key={tableNumber} value={tableNumber}>
                    Table {tableNumber}
                  </option>
                ))}
              </select>
              {/* Dropdown arrow icon */}
              <div className="select-icon">
                <TiArrowSortedDown className="icon" />
              </div>
            </label>

            {/* Display QR code and navigation button if a table is selected */}
            {selectedTable && (
              <div className="QR-btn">
                {/* QR code for selected table */}
                <QRCodeGenration tableNumber={selectedTable} />
                <button onClick={() => handleScanQRCode(selectedTable)}>
                  Desktop Menu
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    <div>
      <AboutPage/>
      <Services/>
      <ContactPage/>
      <FooterPage/>
      </div>
      </section>
  );
};

export default CustomerHomePage;
