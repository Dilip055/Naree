import React from 'react'
import styles from './About.module.css'
import image1 from "/src/assets/cat1.webp"
import image2 from "/src/assets/cat3.webp"

const About = () => {
  return (
    <>
    <section className={styles.aboutsection}>
        <div className={styles.aboutcontent}>
            <h1>Story behind <br/> The Weavers Shop</h1>

            <h2>About Us</h2>
            <p>
                A timeless finesse and charm bestowed upon you in the form of exceptionally crafted and dignified designs 
                to engulf your physical self in a boundless materialistic world of splendor. Welcome to the Weavers Shop by Raavi, 
                where fashion and tradition seam for a modern twist through an exemplary collection of silk sarees, unstitched suits, 
                jewellery, and more.
            </p>

            <h3>• Fashion meets tradition</h3>
            <p>
                At Weavers Shop by Raavi, we harmonize our country’s original and expressive traditions with a heightened sense 
                of craftsmanship for modern aesthetics. Our founder, Raavi, is determined to break the limits of traditionalism, 
                thereby creating substantially evolved impressions that align with the tastes of the current generation for an 
                enchanting showcase of rich colors and pastel shades.
            </p>

            <h3>• The experience</h3>
            <p>
                As your fingers traverse our exquisite saree styles, representing the diverse cultures of our country, 
                we promise a soothing and comforting experience because we weave life into our love-infused sarees. 
                Every fold and drape echoes an entrenched story, highlighting the meticulous craftsmanship of our best 
                weavers from different rich heritages in the country, all under one roof for you to cherish and celebrate.
            </p>
        </div>

        <div className={styles.aboutimages}>
            <img src={image1} alt="Weaver Shop Image 1" className={styles.smallimage}/>
            <img src={image2} alt="Weaver Shop Image 2" className={styles.largeimage}/>
        </div>
    </section>
    <div className="shipping__section section-template--16324358242385__9e1c617c-9bf1-4b11-bea8-6bbaed5c448a-padding color-background-1">
  <div className="container">
    <div className="section-heading text-center   mb-70 ">
      
      <h2 className="section-heading__title  ">
        

      </h2>
      
    </div>

    <div className="promotion--grid promotion--desktop-column-4 promotion--laptop-column-3 promotion--mobile-column-1"><div className="promotion--card text-left promotion--card-icon--left color-background-1  ">
              <div className="promotion--card-icon  ">
                  

</div>
              <div className="promotion--card--content">
                <h3 className="shipping__items--title h5">Free Shipping</h3>
                <p className="shipping__items--desc">Free Shipping for all orders</p>
              </div>
            </div><div className="promotion--card text-left promotion--card-icon--left color-background-1  ">
              <div className="promotion--card-icon  ">
                  

</div>
              <div className="promotion--card--content">
                <h3 className="shipping__items--title h5">Free Returns</h3>
                <p className="shipping__items--desc">Within 30 days for an Returns.</p>
              </div>
            </div><div className="promotion--card text-left promotion--card-icon--left color-background-1  ">
              <div className="promotion--card-icon  ">
                  

</div>
              <div className="promotion--card--content">
                <h3 className="shipping__items--title h5">Secure Payment</h3>
                <p className="shipping__items--desc">Within 30 days for an exchange.</p>
              </div>
            </div><div className="promotion--card text-left promotion--card-icon--left color-background-1  ">
              <div className="promotion--card-icon  ">
                  

      
</div>
              <div className="promotion--card--content">
                <h3 className="shipping__items--title h5">Online Support</h3>
                <p className="shipping__items--desc">24 hours a day, 7 days a week</p>
              </div>
            </div></div>
  </div>
</div>
    </>
  )
}

export default About