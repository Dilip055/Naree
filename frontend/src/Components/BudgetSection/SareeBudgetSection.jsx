import React from "react";
import styles from "./SareeBudgetSection.module.css";
import img1 from "/src/assets/BudgetSection/img1.webp";
import img2 from "/src/assets/BudgetSection/img2.webp";
import img3 from "/src/assets/BudgetSection/img3.webp";
import img4 from "/src/assets/BudgetSection/img4.webp";
import img5 from "/src/assets/BudgetSection/img5.webp";
import img6 from "/src/assets/BudgetSection/img6.webp";

const sareeCategories = [
  {  image: img1 },
  {  image: img2 },
  {  image: img3 },
  {  image: img4 },
  {  image: img5 },
  {  image: img6 },
];
 

const SareeBudgetSection = () => {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Shop Sarees By Budget</h2>
      <p className={styles.subheading}>Find your perfect drape, for every price</p>
      <div className={styles.container}>
        {sareeCategories.map((category, index) => (
          <div key={index} className={styles.item}>
            <div className={styles.imageWrapper}>
              <img
                src={category.image}
                alt={category.price}
                className={styles.image}
              />
            </div>
           
          </div>
        ))}
      </div>
    </section>
  );
};

export default SareeBudgetSection;
