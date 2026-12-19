import React from 'react'
import Marquee from "react-fast-marquee";
import styles from "./Marque.module.css"
import ship from "/src/assets/social-icons/ready_to_ship.webp"

const Marque = () => {
  return (
    <Marquee gradient={false} speed={80} className={styles.marque} pauseOnHover={true} >
        <span>🚚 Free Shipping on Orders Over &#8377;400 &nbsp; | &nbsp;</span>
      <span>🎉 New Arrivals Every Week &nbsp; | &nbsp;</span>
      <span>🔥 Up to 50% off Sale Items</span>
      <img src={ship} alt="" className={styles.ship} /> 
    </Marquee>
  )
}

export default Marque