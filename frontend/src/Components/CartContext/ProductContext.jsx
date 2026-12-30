import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const BASE_URL = import.meta.env.VITE_BASE_URL;

  // ✅ Fetch products from the server
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/api/products/productItems`);
      const payload = res.data;
      const productList = [
        payload,
        payload?.products,
        payload?.items,
        payload?.data,
      ].find(Array.isArray) ?? [];
      setProducts(productList);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
      toast.error("Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ Add Product
  const addProduct = async (newProduct) => {
    try {
      const res = await axios.post(`${BASE_URL}/api/products/add`, newProduct, {withCredentials:"include"});
      setProducts((prev) => [...prev, res.data.product]);
      fetchProducts()
      toast.success("Product added successfully!");
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error("Failed to add product.");
    }
  };

  // ✅ Update Product
  const updateProduct = async (id, updatedData) => {
    try {
      const res = await axios.put(`${BASE_URL}/api/products/update/${id}`, updatedData);
      setProducts((prev) =>
        prev.map((product) => (product._id === id ? res.data.product : product))
      );
      toast.success("Product updated successfully!");
    } catch (error) {
      console.error("Error updating product:", error);
      toast.error("Failed to update product.");
    }
  };

  // ✅ Delete Product
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/api/products/delete/${id}`);
      setProducts((prev) => prev.filter((product) => product._id !== id));
      toast.success("Product deleted successfully!");
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Failed to delete product.");
    }
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, fetchProducts, loading }}>
      {children}
    </ProductContext.Provider>
  );
};
