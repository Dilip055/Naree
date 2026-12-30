import React from 'react'
import { NavLink } from 'react-router'
import styles from "./TopNav.module.css"

const TopNav = () => {
 
  return (
    <div className={styles.marqueetopnav}>
      <p>SUMMER SALE FOR ALL PRODUCTS AND FREE EXPRESS INTERNATIONAL DELIVERY - OFF 50%! <NavLink className={styles.marqueelink} to="/">  </NavLink></p>
  </div>
  
  )
}

export default TopNav
