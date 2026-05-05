import React from 'react'
import { CiInstagram } from "react-icons/ci";
import { CiYoutube } from "react-icons/ci";
import { CiFacebook } from "react-icons/ci";
import { CiTwitter } from "react-icons/ci";

import { CiLocationOn } from "react-icons/ci";
import { MdOutlineEmail } from "react-icons/md";
import { IoIosCall } from "react-icons/io";


import '../Customer.Component/Customer.StylePage.css';


const FooterPage = () => {
  return (
    <div className='footer'>
    <div className="footer-card">
        <p>QuickPick SmartEats</p>
        <ul>
            <li>About</li>
            <li>Contact</li>
            <li>Reservation</li>
            <li>Policy and Conditions</li>
        </ul>
    </div>
    <div className="footer-card">
        <p>Contact</p>
        <ul>
            <li><CiLocationOn />
            Location: Hyderabad</li>
            <li><IoIosCall />
            contact number: 420-2246524</li>
            <li><MdOutlineEmail />
            email: ourhotel2024@gmail.com</li>
        </ul>
        <div className="social-media">
            <CiInstagram />
            <CiYoutube />
            <CiFacebook />
            <CiTwitter />
        </div>
    </div>
    <div className="footer-card">
        <p>Timings</p>
        <ul>
            <li>Monday to Saturday <span>8:00AM - 10:00PM</span></li>
            <li>Sunday <span>10:00AM - 10:00PM</span></li>
        </ul>
    </div>
    <div className="footer-card">
        <p>For More</p>
        <div><input type="email" placeholder='enter your email address' name="" id="" />
            <button>Signup</button>
        </div>
    </div>
</div>
  )
}

export default FooterPage