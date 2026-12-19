import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import banner1 from "/src/assets/Banner/banner1.webp";
import banner2 from "/src/assets/Banner/banner2.webp";
import banner3 from "/src/assets/Banner/banner3.webp";
import styles from "./MainSlider.module.css";

const MainSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    pauseOnHover: false,
  };

  return (
    <div className={styles.slidercontainer}>
      <Slider {...settings}>
        {[banner1, banner2, banner3].map((image, index) => (
          <div key={index} className={styles.bannerslide}>
            <img 
              src={image} 
              alt={`Slide ${index + 1}`} 
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default MainSlider;
