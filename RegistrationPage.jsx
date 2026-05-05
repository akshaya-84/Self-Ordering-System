import React from "react";
import { Link } from "react-router-dom";
// import NavbarPage from "./NavbarPage";

const RegistrationPage = () => {
  return (
    <div id="registration-page">
        {/* <NavbarPage/> */}
      <h2>Register For More Information</h2>
      <form action="">
        <div>
          <label htmlFor="name">User Name : </label>
          <input
            type="text"
            placeholder="enter user name"
            id="name"
            name="name"
          />
        </div>
        <div>
          <label htmlFor="email">E-mail Address : </label>
          <input
            type="email"
            placeholder="enter your email id"
            id="email"
            name="email"
          />
        </div>
        <div>
          <label htmlFor="mobile">Mobile Number : </label>
          <input
            type="number"
            placeholder="enter your mobile no"
            id="mobile"
            name="mobile"
          />
        </div>
        <div>
          <label htmlFor="password">Create Password : </label>
          <input
            type="password"
            placeholder="create password"
            id="password"
            name="password"
          />
        </div>
        <div>
          <label htmlFor="confirmPass">Confirm Password : </label>
          <input
            type="password"
            placeholder="confirm your password"
            id="confirmPass"
            name="confirmPass"
          />
        </div>
        <button className="signupBtn"><Link to='/'>signup</Link></button>
      </form>
    </div>
  );
};

export default RegistrationPage;
