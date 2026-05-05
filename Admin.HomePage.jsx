import React from 'react'
import {Link} from 'react-router-dom'
import './Admin.StylePage.css'
import logo from '../../Assets/logo.png'

const AdminHomePage = () => {
    const handleLogout = () => {
        // Clear all stored session data
        localStorage.removeItem("orders");
        localStorage.removeItem("acceptedOrders");
        localStorage.removeItem("selectedItems");
        localStorage.removeItem("tables");
      
        // Redirect to login page
        window.location.href = "/login";
      };
      
  return (
    <section id='admin-homepage'>
        <nav>
            <div className="logo">
                <img src={logo} alt="logo-image" />
                <h1>QuickPick SmartEats</h1>
            </div>
            <div className="nav-bar">
                <ul>
                    <li><Link to="/admin">Dashboard</Link></li>
                    <li><Link to='/managefood'>Menu Dishes</Link></li>
                    <li><Link to="/table">Tables</Link></li>
                    <li><Link to="/orders">Orders</Link></li>
                    <li><Link to="/payment">Payment History</Link></li>
                    <li><Link to="/employees">Employees</Link></li>
                    <button onClick={handleLogout}>Logout</button>
                </ul>
            </div>
        </nav>
    </section>
  )
}

export default AdminHomePage