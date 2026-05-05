import React from 'react'
import '../Customer.Component/Customer.StylePage.css';
import logo from '../../Assets/logo.png'; // Importing logo image
import { Link } from 'react-router-dom';


const NavbarPage = () => {
  return (
      <header>
            {/* Header section with navigation */}
        <nav>
          {/* Logo and title */}
          <div className="logo-content">
            <img src={logo} alt="QuickPick SmartEats Logo" />
            <h1> QuickPick SmartEats</h1>
          </div>
          {/* Navigation links */}
          <ul>
            <li>
              <a href='#homepage-container'>Home</a>
            </li>
            <li>
              <a href="#about-page">About</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#contact">Contact Us</a>
            </li>
            <button className="signupBtn"><Link to='/signup'>Signup</Link></button>
          </ul>
        </nav>
      </header>
  )
}

export default NavbarPage