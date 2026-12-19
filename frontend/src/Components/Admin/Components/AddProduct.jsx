import React, { useState, useContext } from "react";
import axios from "axios";
import styles from "./AddProduct.module.css";
import { toast } from "react-toastify";
import { ProductContext } from "../../CartContext/ProductContext";

const AddProduct = () => {
  const { addProduct } = useContext(ProductContext); // Get the function to update products

  const initialProductState = {
    title: "",
    price: "",
    oldPrice: "",
    rating: "",
    reviews: "",
    discount: "",
    fabric: "",
    sareeLength: "",
    washCare: "",
  };

  const [product, setProduct] = useState(initialProductState);
  const [mainImage, setMainImage] = useState(null);
  const [otherImages, setOtherImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleMainImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setMainImage(file);
  };

  const handleMultipleImageUpload = (e) => {
    setOtherImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!mainImage) {
      toast.error("Please upload a main image.");
      return;
    }

    setLoading(true);
    try {
      addProduct(product); // Update the product context

      const formData = new FormData();
      Object.entries(product).forEach(([key, value]) => formData.append(key, value));
      formData.append("image", mainImage);
      otherImages.forEach((image) => formData.append("images", image));

      const response = await axios.post("http://localhost:5000/api/addProduct", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.status === 201) {
        toast.success("Product added successfully!");
        setProduct(initialProductState);
        setMainImage(null);
        setOtherImages([]);
      } else {
        throw new Error("Failed to add product");
      }
    } catch (error) {
      console.error("Error uploading product:", error);
      toast.error("Failed to add product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.mainContent}>
        <h2>Add New Product</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input type="text" name="title" placeholder="Product Title" value={product.title} onChange={handleChange} required />
          <input type="number" name="price" placeholder="Price" value={product.price} onChange={handleChange} required />
          <input type="number" name="oldPrice" placeholder="Old Price" value={product.oldPrice} onChange={handleChange} />

          <label>Main Image:</label>
          <input type="file" accept="image/*" onChange={handleMainImageUpload} required />
          {mainImage && <img src={URL.createObjectURL(mainImage)} alt="Main Preview" className={styles.previewImage} />}

          <label>Additional Images:</label>
          <input type="file" accept="image/*" multiple onChange={handleMultipleImageUpload} />
          <div className={styles.imagePreviewContainer}>
            {otherImages.map((img, index) => (
              <img key={index} src={URL.createObjectURL(img)} alt={`Preview ${index + 1}`} className={styles.previewImage} />
            ))}
          </div>

          <input type="number" name="rating" placeholder="Rating" value={product.rating} onChange={handleChange} />
          <input type="number" name="reviews" placeholder="Reviews" value={product.reviews} onChange={handleChange} />
          <input type="number" name="discount" placeholder="Discount (%)" value={product.discount} onChange={handleChange} />
          <input type="text" name="fabric" placeholder="Fabric Type" value={product.fabric} onChange={handleChange} required />
          <input type="number" name="sareeLength" placeholder="Saree Length (meters)" value={product.sareeLength} onChange={handleChange} required />
          <input type="text" name="washCare" placeholder="Wash Care Instructions" value={product.washCare} onChange={handleChange} required />

          <button type="submit" disabled={loading}>
            {loading ? "Adding Product..." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
