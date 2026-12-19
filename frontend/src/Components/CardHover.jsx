import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";
import img1 from "/src/assets/img1.jpg";
import img2 from "/src/assets/img2.jpg";

const cardData = [
  { id: 1, image1: img1, image2: img2 },
  { id: 2, image1: img1, image2: img2 },
  { id: 3, image1: img1, image2: img2 },
  { id: 4, image1: img1, image2: img2 },
  { id: 5, image1: img1, image2: img2 },
  { id: 6, image1: img1, image2: img2 },
];

const styles = {
  sliderContainer: {
    width: "100%",
    margin: "0 auto",
    padding: "20px 0",
  },
  card: {
    position: "relative",
    width: "100%",
    height: "500px",
    overflow: "hidden",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
  },
  cardImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    position: "absolute",
    transition: "opacity 0.2s ease-in-out",
  },
  hoverImage: {
    opacity: 0,
  },
};

const CardHover = () => {
  return (
    <div style={styles.sliderContainer} className="container">
      <Swiper
        slidesPerView={5} // Default: 5 slides visible
        spaceBetween={20} 
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Pagination, Navigation]}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
          1920: { slidesPerView: 5 },
        }}
        className="mySwiper"
      >
        {cardData.map((card) => (
          <SwiperSlide key={card.id}>
            <div
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.children[0].style.opacity = "0";
                e.currentTarget.children[1].style.opacity = "1";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.children[0].style.opacity = "1";
                e.currentTarget.children[1].style.opacity = "0";
              }}
            >
              <img src={card.image1} alt="Card" style={{ ...styles.cardImage }} />
              <img src={card.image2} alt="Hover Card" style={{ ...styles.cardImage, ...styles.hoverImage }} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CardHover;
