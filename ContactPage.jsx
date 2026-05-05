import React from "react";
import { CiInstagram } from "react-icons/ci";
import { CiFacebook } from "react-icons/ci";
import { CiYoutube } from "react-icons/ci";
import { CiTwitter } from "react-icons/ci";

const ContactPage = () => {
  return (
    <section id="contact">
      <div className="conatct-details">
        <h3>Contact Us</h3>
        <div>
          <p>
            Address:{" "}
            <span>
              Hyderabad, Madhapur, near police station. Telangana, 500050
            </span>
          </p>
          <p>Contact: <span>+91 9256430021</span></p>
          <p className="social">
            Follow in : <CiInstagram />  <CiFacebook />  <CiYoutube />  
            <CiTwitter />
          </p>
        </div>
      </div>
      <form action="post">
        <h3>Feedback Form</h3>
        <div>
          <label htmlFor="name">User Name: </label>
          <input type="text" name="name" id="name" />
        </div>
        <div>
          <label htmlFor="email">Email Address: </label>
          <input type="email" name="email" id="email" />
        </div>
        <div>
          <label htmlFor="comment">Feedback: </label>
          <textarea
            name="comment"
            id="comment"
            placeholder="write a feedback here..."
          ></textarea>
        </div>
        <button>submit</button>
      </form>
    </section>
  );
};

export default ContactPage;
