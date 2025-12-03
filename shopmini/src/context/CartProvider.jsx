import React, {  useState,} from "react";
import {CartContext} from "./CartContext.js";
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(() =>
  JSON.parse(localStorage.getItem("user") || "null")); // null = chưa đăng nhập
  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find(item => item.id === product.id);
      if (exist) {
        // Nếu đã có, tăng quantity
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Thêm sản phẩm mới với quantity=1
      return [...prev, { ...product, quantity: 1 }];
    });
  };
   // Hàm xóa sản phẩm khỏi giỏ hàng 
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter(item => item.id !== id));
  };

  //Hàm tăng số lượng sản phẩm trong giỏ hàng
  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
    );
  };

  //Hàm giảm số lượng sản phẩm trong giỏ hàng
  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev.map(item =>  item.id === id ? { ...item, quantity: Math.max(item.quantity - 1, 1) } : item)
    );
  }

  // hàm đăng nhập
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // hàm đăng xuất
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, user, login, logout, setUser, setCart}}>
      {children}
    </CartContext.Provider>
  );
}
