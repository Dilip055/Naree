import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import styles from "./Teasimonal.module.css"; // Import CSS module
import c1 from "/src/assets/testimonal/c1.jpg";
import c2 from "/src/assets/testimonal/c2.jpg";
import c3 from "/src/assets/testimonal/c3.jpg";
import c4 from "/src/assets/testimonal/c4.jpg";
import c5 from "/src/assets/testimonal/c5.jpg";
import c6 from "/src/assets/testimonal/c6.jpg";

const testimonalData = [
  {
    id: 1,
    src: c1,
    data: "The customer service at Naree is unmatched! I had a question about my order, and the team responded promptly. My saree arrived on time, and it's gorgeous.",
    name: "Krishma Sharma",
  },
  {
    id: 2,
    src: c2,
    data: "Absolutely love the fabric quality! The colors are even more vibrant in person. I wore my saree to a wedding, and I received so many compliments. ",
    name: "Ankita",
  },
  {
    id: 3,
    src: c3,
    data: "Fast shipping and excellent packaging. The saree I ordered was even better than expected. Great experience shopping with Naree!",
    name: "Priya",
  },
  {
    id: 4,
    src: c4,
    data: "Naree never disappoints! This is my third purchase, and the quality remains top-notch. The intricate designs and lightweight material make it perfect for all occasions.",
    name: "Anushka",
  },
  {
    id: 5,
    src: c5,
    data: "Customer support was incredibly helpful in selecting the right saree. I was impressed with the craftsmanship and the unique design. Will be buying more soon!",
    name: "Kavita Jain",
  },
  {
    id: 6,
    src: c6,
    data: "Best online shopping experience! The saree was true to the images, and the stitching was perfect. Perfect for festive wear!",
    name: "Anjali Patel",
  },
];

const Testimonal = () => {
  return (
    <div className={styles.testimonialContainer}>
      <h2 className={styles.testimonialHeading}>Customer Testimonials</h2>
      <Swiper
        slidesPerView={4}
        spaceBetween={10}
        loop={true}
        autoplay={{delay: 5000, disableOnInteraction: false}}
        
   
        
        modules={[ Autoplay]}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
        className={styles.swiperContainer}
      >
        {testimonalData.map((item) => (
          <SwiperSlide key={item.id} className={styles.swiperSlide}>
            <div className={styles.videoContainer}>
              <img src={item.src} alt="testimonial" className={styles.testimonialImage} />
            </div>
            <div className={styles.testimonialText}>
            <p className={styles.testimonialText}>{item.data}</p>
            <h3 className={styles.testimonialName}>{item.name}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Testimonal;
