import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import video1 from '../../assets/video/v1.mp4'
const videoData = [
  { id: 1, src: video1 },
  { id: 2, src: "https://meenabazaar.com/cdn/shop/files/quinn_ttybo4erz4od13zszoq7t7i4.mp4" },
  { id: 3, src: "https://meenabazaar.com/cdn/shop/files/quinn_zri0saluiezmp2j8y5qz6buq.mp4" },
  { id: 4, src: "https://meenabazaar.com/cdn/shop/files/quinn_x1jq0uvszaqhzmzoue4nubpl.mp4" },
  { id: 5, src: "https://meenabazaar.com/cdn/shop/files/quinn_jo0howkqhdyorjjxkmyqtmjm.mp4" },
  { id: 6, src: "https://meenabazaar.com/cdn/shop/files/quinn_cyixv63mqt2fj4296ae0ue8n.mp4" },
];

const styles = {
  sliderContainer: {
    width: "100%",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "20px 0",
  },
  videoCard: {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  videoElement: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "10px",
  },
};

const VideoSlider = () => {
  return (
    <div style={styles.sliderContainer}>
      {/* Inline styles for Swiper arrows */}
      <style>
        {`
          .swiper-button-prev, .swiper-button-next {
            color: white;
            background-color: rgba(0, 0, 0, 0.5);
            width: 30px;
            height: 30px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            transition: 0.3s ease-in-out;
          }

          .swiper-button-prev:hover, .swiper-button-next:hover {
            background-color: rgba(255, 255, 255, 0.8);
            color: black;
          }

          .swiper-button-prev::after, .swiper-button-next::after {
            font-size: 18px;
            font-weight: bold;
          }

          .swiper-button-prev {
            left: 5px;
          }

          .swiper-button-next {
            right: 5px;
          }
        `}
      </style>

      <Swiper
        slidesPerView={4} 
        spaceBetween={10}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }} 
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Pagination, Navigation, Autoplay]}
        breakpoints={{
          320: { slidesPerView: 1 }, 
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
        className="mySwiper"
      >
        {videoData.map((video) => (
          <SwiperSlide key={video.id} style={{ height: "300px" }}>
            <div style={styles.videoCard}>
              <video
                src={video.src}
                style={styles.videoElement}
                muted
                loop
                playsInline
                autoPlay
                onLoadedData={(e) => e.target.play()} 
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default VideoSlider;
