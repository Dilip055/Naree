import React from "react";
import styles from "./CategoriesBanner.module.css";
import B1 from "/src/assets/CategoruBanner/B1.jpg";
import B2 from "/src/assets/CategoruBanner/B2.jpg";
import B3 from "/src/assets/CategoruBanner/B3.webp";
import { Link } from "react-router";

const CategoryBanner = () => {
  const sarees = [
    {
      id: 1,
      image: B1, // Replace with actual image URL
      title: "Work Sarees",
      description: "Effortless Elegance Everyday",
    },
    {
      id: 2,
      image: B2,
      title: "Georgette Sarees",
      description: "Shine bright at celebrations",
    },
    {
      id: 3,
      image: B3,
      title: "Combos",
      description: "Double the Joy & Style",
    },
  ];

  return (
    <div className={styles.sareecontainer}>
      {sarees.map((item) => (
        <div key={item.id} className={styles.sareecard}>
          <img src={item.image} alt={item.title} className={styles.sareeimage} />
          <div className={styles.sareetext}>
            <h3>{item.description}</h3>
            <h2>{item.title}</h2>
            <Link className={styles.shopnowbtn}>Shop Now</Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoryBanner;
