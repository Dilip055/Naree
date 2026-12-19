import React from 'react'
import { Route, Routes } from 'react-router'
import App from '../App'

import Login from './Login'
import Header from './Header/Header'
import SignUp from './SignUp'
import Home from './Home'

import AddtoCartPage from './AddtoCartPage'
import WishList from './WishList'
import ProductDetails from './ProductCard/ProductDetails'
import About from './About/About'
import Checkout from './Checkout/Checkout'
import { Payment } from '@mui/icons-material'
import Products from './ProductCard/Products'
import Shop from './Shop/Shop'
import AdminMain from './Admin/AdminMain/AdminMain'
import AddProduct from './Admin/Components/AddProduct'
import ViewProducts from './Admin/Components/ViewProducts'
import Orders from './Admin/Components/Orders'
import AdLogin from './Admin/AdminLogin/Login'

const Routing = () => {
  return (
    <Routes>
        <Route path="/" element={<App />}>
            <Route  element={<Header />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="cartpage" element={<AddtoCartPage />} />
            <Route path="wishlist" element={<WishList />} />
            <Route path="/product/:id" element={<ProductDetails/>} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="shop" element={<Shop />} />
            </Route>
            <Route path="register" element={<SignUp />} />
            <Route path="login" element={<Login />} />
            <Route path="/admin" element={<AdminMain />}>
                  <Route path="add-product" element={<AddProduct />} />
                  <Route path="products" element={<add />} />
                  <Route path="view-products" element={<ViewProducts />} />
                  <Route path="orders" element={<Orders />} />
                  <Route path="/admin/edit-product/:id" element={<AddProduct />}/>
            </Route>
            <Route path="/adminlogin" element={<AdLogin />} />
            
            
        </Route>
    </Routes>
  )
}

export default Routing