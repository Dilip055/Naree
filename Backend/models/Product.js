import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number },
    image: { type: String, required: true }, // Main image
    images: { type: [String], default: [] }, // Multiple images
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    fabric: { type: String, required: true },
    sareeLength: { type: Number, required: true },
    washCare: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Product", ProductSchema);
