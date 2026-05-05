import React from 'react'
import '../Customer.Component/Customer.StylePage.css'
import ourhotel from '../../Assets/hotel_gif.gif'

const AboutPage = () => {
  return (
    <div id="about-page">
      <div className="about-images">
          <img src={ourhotel} alt="" />
        </div>
    <div className="about-text">
      <h3>-- About Us --</h3>
      <h5>Welcome to <span>Our Hotel</span></h5>
      <p>We provide healthy and testy food with the expert master chef's from past 20years. Order the food with smart technology, enjoy the food with love.</p>
      <div className="food-rating">
        <h4>Food Rating: </h4><span>4.5/5</span>
      </div>
    </div>
  </div>
  )
}

export default AboutPage