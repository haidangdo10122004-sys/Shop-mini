import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext.js";
import axios from "axios";
export default function UserProfile() {
  const navigate = useNavigate();
  const {user,setUser, logout } = useContext(CartContext);
  // Lấy user từ localStorage
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  useEffect(() => {
    if (!user) {
      // Nếu chưa đăng nhập thì chuyển về login
      navigate("/login");
    }
  }, [user, navigate]);

  // Xử lý lưu thay đổi thông tin
  const handleSave = async () => {
    const updatedUser = { ...user, name, email };
    try {
      await axios.put(`http://localhost:5000/users/${user.id}`, updatedUser);// Cập nhật thông tin trên server
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));// Cập nhật localStorage
      alert("Cập nhật thông tin thành công!");
  } catch (error) {
      alert("Lỗi khi cập nhật thông tin!");
      console.error(error);
  }
  };
  if (!user) return null; // Nếu chưa login, không hiển thị gì

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Quản lý tài khoản</h1>

      <label className="block mb-2 font-semibold">Tên</label>
      <input
        type="text"
        className="w-full border p-2 rounded mb-4"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label className="block mb-2 font-semibold">Email</label>
      <input
        type="email"
        className="w-full border p-2 rounded mb-4"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        onClick={handleSave}
        className="w-full bg-green-500 text-white py-2 rounded mb-4 hover:bg-green-600"
      >
        Lưu thay đổi
      </button>

      <button
        onClick={logout}
        className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
      >
        Đăng xuất
      </button>
    </div>
  );
}
