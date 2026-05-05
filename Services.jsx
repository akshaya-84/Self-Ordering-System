import React from 'react'
import chef from '../../Assets/chef.png'
import food from '../../Assets/food.png'
import order from '../../Assets/order.png'

const Services = () => {
  return (
    <div id="services">
    <div className="card">
      <img src={chef} alt="chef" />
      <h3>Master Chef</h3>
      <p>cooking experts with 5+ years experiance, enjoy the food and please give a feedback</p>
    </div>
    <div className="card">
      <img src={food} alt="chef" />
      <h3>Quality Food</h3>
      <p>cooking experts with 5+ years experiance, enjoy the food and please give a feedback</p>
    </div>
    <div className="card">
      <img src={order} alt="chef" />
      <h3>Digital Order</h3>
      <p>cooking experts with 5+ years experiance, enjoy the food and please give a feedback</p>
    </div>
  </div>
  )
}

export default Services