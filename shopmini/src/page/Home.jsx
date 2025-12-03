import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
export default function Home() {
  const [products, setProducts] = useState([]);// Nơi lưu trữ dữ liệu sản phẩm, khởi tạo mặc định ban đầu là mảng rỗng
  const [loading, setLoading] = useState(true);// Trạng thái tải dữ liệu, khởi tạo mặc định là đang tải(true)
  const [error, setError] = useState(null);//Trạng thái lỗi, khởi tạo mặc định là không có lỗi(null)

  useEffect(() => {
    axios.get("http://192.168.1.5:5000/products")
      .then(res => {
        console.log("Dữ liệu trả về từ API:", res.data);
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi khi lấy dữ liệu từ API:", err);
        setError("Lấy dữ liệu thất bại!");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (error) return <p>{error}</p>;

  // DEBUG: hiển thị kiểu dữ liệu products
console.log("Kiểu products:", typeof products);
console.log("products:", products);

if (!Array.isArray(products)) {
  return <p>Dữ liệu sản phẩm không phải mảng!</p>;
}
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map(product => (
        <Link
          to={`/product/${product.id}`}
          key={product.id}
          className="border rounded p-4 shadow hover:shadow-lg transition"
        >
          <img src={product.image} alt={product.name} className="w-full h-40 object-cover mb-4" />
          <h2 className="text-xl font-semibold">{product.name}</h2>
          <p className="text-red-500 font-bold">{product.price.toLocaleString()} VNĐ</p>
        </Link>
      ))}
    </div>
  );
}
