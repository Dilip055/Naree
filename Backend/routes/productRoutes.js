import express from "express";
import multer from "multer";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import Product from "../models/Product.js";
import process from 'process'

dotenv.config();

const router = express.Router();

// Ensure 'uploads/' directory exists
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// ✅ Multer Storage Configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "-"));
  },
});

const upload = multer({ storage });

// ✅ Add Product Route
router.post("/add", upload.array("images", 5), async (req, res) => {
  try {
    const { title, price, oldPrice, rating, reviews, discount, fabric, sareeLength, washCare } = req.body;

    // Convert file paths to accessible URLs
    const imageUrls = req.files.map((file) => `${req.protocol}://${req.get("host")}/uploads/${file.filename}`);

    const newProduct = new Product({
      title,
      price,
      oldPrice,
      image: imageUrls[0], // First image as the main product image
      images: imageUrls, // Store all images
      rating,
      reviews,
      discount,
      fabric,
      sareeLength,
      washCare,
    });

    await newProduct.save();
    res.status(200).json({ message: "Product added successfully!", product: newProduct });
  } catch (error) {
    res.status(500).json({ error: "Failed to add product", message: error.message });
  }
});

router.get("/productItems", async (req, res) => {
  try {
    const products = await Product.find();

    // Ensure image URLs are absolute
    const updatedProducts = products.map((product) => ({
      ...product._doc,
      image: product.image.startsWith("http")
        ? product.image
        : `${req.protocol}://${req.get("host")}/${product.image.replace(/\\/g, "/")}`,
      images: product.images.map((img) =>
        img.startsWith("http") ? img : `${req.protocol}://${req.get("host")}/${img.replace(/\\/g, "/")}`
      ),
    }));

    res.status(200).json(updatedProducts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products", message: error.message });
  }
});


router.put("/update/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProduct = await Product.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product updated successfully!", product: updatedProduct });
  } catch (error) {
    res.status(500).json({ error: "Failed to update product", message: error.message });
  }
});


// ✅ Delete Product Route
router.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Find the product by ID
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Delete the product images from the server
    product.images.forEach((imageUrl) => {
      const filePath = path.join(uploadDir, path.basename(decodeURIComponent(imageUrl)));
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });

    // Delete the product from the database
    await Product.findByIdAndDelete(id);

    res.status(200).json({ message: "Product deleted successfully!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete product", message: error.message });
  }
});

// ✅ Serve Uploaded Images
router.use("/uploads", express.static(uploadDir));

export default router;
