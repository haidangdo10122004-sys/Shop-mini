import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./page/Home.jsx";
import ProductDetail from "./page/ProductDetail.jsx";
import Cart from "./page/Cart.jsx";
import { CartProvider } from "./context/CartProvider.jsx"; 
import Navbar from "./page/navbar.jsx";
import Search from './page/Search.jsx';
import Login from './page/Login.jsx';
import Register from './page/Register.jsx';
import UserProfile from "./page/UserProfile.jsx";
import CheckoutPage from "./page/CheckoutPage.jsx";
function App() {
  return (
    <CartProvider>  
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/search" element={<Search />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/userprofile" element={<UserProfile/>} /> 
        <Route path="/checkout" element={<CheckoutPage/>} />
      </Routes>
    </BrowserRouter>
    </CartProvider> 
  )
} 
export default App;