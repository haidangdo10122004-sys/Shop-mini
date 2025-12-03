import React, { useContext } from "react";
import { CartContext } from "../context/CartContext.js";
import {useNavigate} from "react-router-dom";
export default function Cart() {
  const { cart, removeFromCart, decreaseQuantity, increaseQuantity  } = useContext(CartContext);
  const navigate = useNavigate();
  const total = cart.reduce((sum, a) => sum + a.price * a.quantity, 0);

  if (cart.length === 0) return <p className="p-6">Giỏ hàng trống.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Giỏ hàng</h1>
      {cart.map(item => (
        <div key={item.id} className="flex items-center justify-between border-b py-4">
          <div>
            <p className="font-semibold">{item.name}</p>
            <p>Số lượng: {item.quantity}</p>
            <p>Giá: {(item.price * item.quantity).toLocaleString()} VNĐ</p>
          </div>
          {/* Nút tăng giảm */}
            <div className="flex items-center mt-2">
              <button
                className="px-3 py-1 bg-gray-300 rounded-l"
                onClick={() => decreaseQuantity(item.id)}
              >
                -
              </button>

              <span className="px-4 py-1 border">{item.quantity}</span>

              <button
                className="px-3 py-1 bg-gray-300 rounded-r"
                onClick={() => increaseQuantity(item.id)}
              >
                +
              </button>
            </div>
          <button
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            onClick={() => removeFromCart(item.id)}
          >
            Xóa
          </button>
        </div>
      ))}
      <div className="text-right font-bold text-xl mt-6">
        Tổng tiền: {total.toLocaleString()} VNĐ
      </div>
      {/* 🔥 NÚT THANH TOÁN */}
      <div className="text-right mt-5">
        <button
          onClick={() => navigate("/checkout")}
          className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 text-lg font-semibold"
        >
          Thanh toán
        </button>
      </div>
    </div>
  );
}