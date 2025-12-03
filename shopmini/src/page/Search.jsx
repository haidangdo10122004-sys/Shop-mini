import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";

export default function Search() {
  const [products, setProducts] = useState([]);  // lưu dữ liệu gốc
  const [result, setResult] = useState([]);      // lưu kết quả lọc

  const location = useLocation();// dùng để lấy thông tin URL hiện tại
  const keyword = new URLSearchParams(location.search).get("keyword") || "";// lấy từ khóa tìm kiếm từ tham số URL

  // 1. Load danh sách sản phẩm 1 lần khi component mount
  useEffect(() => {
    axios.get("http://192.168.1.5:5000/products")
      .then(res => setProducts(res.data))
      .catch(err => {
        console.error("Lỗi lấy dữ liệu sản phẩm:", err);
        setProducts([]); // xử lý lỗi bằng cách để mảng rỗng
      });
  }, []);
//lấy danh sách sản phẩm từ API khi component được gắn vào DOM lần đầu tiên.
  // 2. Mỗi khi `keyword` hoặc `products` thay đổi thì lọc dữ liệu
  useEffect(() => {
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(keyword.toLowerCase())
    );
    setResult(filtered);
  }, [keyword, products]);
//DÙng để lọc dữ liệu sản phẩm từ API khi component được gắn vào DOM lần đầu tiên và lọc sản phẩm dựa trên từ khóa tìm kiếm mỗi khi từ khóa hoặc danh sách sản phẩm thay đổi.
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <h2 className="col-span-full text-2xl mb-4">
        Kết quả tìm kiếm cho: <span className="font-bold">"{keyword}"</span>
      </h2>

      {result.length === 0 && (
        <p className="col-span-full text-red-500">Không tìm thấy sản phẩm nào.</p>
      )}

      {result.map(product => (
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
