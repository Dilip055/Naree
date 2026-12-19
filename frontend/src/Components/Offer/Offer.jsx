import React from 'react'
import VideoSlider from './VideoSlider'
import styles from './Offer.module.css'

const Offer = () => {
  return (
    <>
   

    <div className={styles.productbanner}>
      <div className={styles.bannertext}>
        <h2>Celebrate Holi in Style!</h2>
        <p>Add a splash of style to your celebrations!</p>
        <button className={styles.shopbtn}>SHOP NOW</button>
      </div>

      <div className="product-slider">
        <VideoSlider />
      </div>
    </div>
    </>
  )
}

export default Offer