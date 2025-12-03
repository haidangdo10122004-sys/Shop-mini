import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/users", {
        name,
        email,
        password
      });
      // Lấy token và user từ response backend
      const { token, user } = res.data;

      if (user.email === email) {
        alert("Email đã tồn tại!");
        return; 
      }

      // Lưu vào localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      alert("Đăng ký thành công!");
      navigate("/"); // chuyển về trang chủ
    } catch (error) {
      alert("Đăng ký thất bại hoặc email đã tồn tại!");
      console.log("Error during registration:", error);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleRegister} className="bg-white p-6 rounded-xl shadow w-full max-w-sm">
        <h1 className="text-xl font-bold mb-4">Đăng ký tài khoản</h1>

        <input
          type="text"
          placeholder="Họ và tên"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          className="w-full border p-2 rounded mb-3"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-green-500 text-white p-2 rounded">Đăng ký</button>

        <p className="mt-4 text-center text-sm">
          Đã có tài khoản? <Link to="/login" className="text-blue-600">Đăng nhập</Link>
        </p>
      </form>
    </div>
  );
}
