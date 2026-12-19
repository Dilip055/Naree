import React from 'react'
import banner from '/src/assets/banner.webp'
import styles from './Banner.module.css'

const Banner = () => {
  return (
    <>
        <div className={styles.bannercontainer}>
      <img src={banner} alt="Unstitched Suits" className={styles.bannerimage} />
      
      </div>
   
    </>
  )
}

export default Banner