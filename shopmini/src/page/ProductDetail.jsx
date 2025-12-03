import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext.js";
export default function ProductDetail() {
  const { id } = useParams();// dùng để lấy các tham số trong URL
  const { addToCart } = useContext(CartContext);// hàm thêm vào giỏ hàng từ context
  const [product, setProduct] = useState(null);// thông tin sản phẩm
  const [loading, setLoading] = useState(true);// trạng thái tải sản phẩm
  const [error, setError] = useState(null);// lỗi khi tải sản phẩm
  const [related, setRelated] = useState([]);

  useEffect(() => {
    axios.get(`http://192.168.1.5:5000/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Không tìm thấy sản phẩm.");
        setLoading(false);
      });
  }, [id]);// tải thông tin sản phẩm khi component được gắn vào DOM hoặc id thay đổi

  useEffect(() => {
  if (!product) return;

  axios.get(`http://192.168.1.5:5000/products`)
    .then(res => {
      let all = res.data;

      // Lấy từ khóa đầu tiên trong tên (ví dụ: "Áo", "Quần")
      let keyword = product.name.split(" ")[0]; 

      // Lọc sản phẩm liên quan theo từ khóa đầu tiên của tên
      let filtered = all.filter(p =>
        p.id !== product.id && p.name.includes(keyword)
      );

      // Nếu không tìm thấy -> fallback: lấy ngẫu nhiên 3 sản phẩm
      if (filtered.length === 0) {
        filtered = all.filter(p => p.id !== product.id)
                      .sort(() => 0.5 - Math.random())
                      .slice(0, 3);
      }

      setRelated(filtered);
    })
    .catch(err => console.log(err));
}, [product]);

      
  if (loading) return <p>Đang tải sản phẩm...</p>;
    if (error) return <p>{error}</p>;
  if (!product) return null;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <img src={product.image} alt={product.name} className="w-full h-64 object-cover mb-6" />
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p className="text-xl text-red-600 font-semibold mb-4">{product.price.toLocaleString()} VNĐ</p>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        onClick={() => addToCart(product)}
      >
        Thêm vào giỏ hàng
      </button>
      <div className="mt-10">
  <h2 className="text-2xl font-bold mb-4">Sản phẩm liên quan</h2>

  {related.length === 0 ? (
    <p>Không có sản phẩm liên quan.</p>
  ) : (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {related.map(item => (
        <div
          key={item.id}
          className="border p-3 rounded cursor-pointer hover:shadow"
          onClick={() => window.location.href = `/product/${item.id}`}
        >
          <img src={item.image} alt={item.name} className="w-full h-32 object-cover mb-2" />
          <p className="font-semibold">{item.name}</p>
          <p className="text-red-600">{item.price.toLocaleString()} VNĐ</p>
        </div>
      ))}
    </div>
  )}
</div>

    </div>
  );
}
