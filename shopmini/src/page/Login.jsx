import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext.js";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(CartContext);  // Lấy hàm login từ context

  const handleLogin = async (e) => {
    e.preventDefault();// Ngăn chặn hành vi mặc định của form khi submit (reload trang)
    try {
    const res = await axios.get("http://localhost:5000/users", {
      params: { email, password }
    });

    if (res.data.length > 0) {
      const user = res.data[0];// Lấy user đầu tiên từ mảng kết quả
      login(user);  // Gọi hàm login từ context để cập nhật trạng thái đăng nhập
      alert("Đăng nhập thành công!");
      navigate("/");
    } else {
      alert("Sai email hoặc mật khẩu!");
    }
  } catch (error) {
    alert("Lỗi khi đăng nhập!");
    console.error("Error during login:", error);
  }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded-xl shadow w-full max-w-sm">
        <h1 className="text-xl font-bold mb-4">Đăng nhập</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) => setEmail(e.target.value)}//Cập nhật biến email trong React state mỗi khi người dùng nhập liệu vào ô input, giúp lưu trữ giá trị hiện tại của ô email.
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) => setPassword(e.target.value)}//Cập nhật biến password trong React state mỗi khi người dùng nhập liệu vào ô input, giúp lưu trữ giá trị hiện tại của ô mật khẩu.
        />

        <button className="w-full bg-blue-500 text-white p-2 rounded">Đăng nhập</button>

        <p className="mt-4 text-center text-sm">
          Chưa có tài khoản? <Link to="/register" className="text-blue-600">Đăng ký</Link>
        </p>
      </form>
    </div>
  );
}
