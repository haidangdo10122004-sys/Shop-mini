import { Link, useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext.js";
function Navbar() {
  const [keyword, setKeyword] = useState(""); // lưu nội dung ô tìm kiếm
  const navigate = useNavigate();             // dùng để điều hướng
  const { user} = useContext(CartContext); // lấy giỏ hàng từ context
  const handleSearch = (e) => {
    e.preventDefault(); // không reload trang
    if (keyword.trim() === "") return;// nếu ô tìm kiếm rỗng thì không làm gì

    navigate(`/search?keyword=${keyword}`);// điều hướng đến trang tìm kiếm với từ khóa
    setKeyword("");// xóa nội dung ô tìm kiếm sau khi submit
  };

  return (
    <div className="bg-gray-800 text-white flex justify-between items-center p-4">
      {/* Logo */}
      <Link to="/" className="font-bold text-xl">🛍️ HDShop</Link>

      {/* Thanh tìm kiếm */}
      <form onSubmit={handleSearch} className="flex items-center">
        <input
          type="text"
          placeholder="Tìm sản phẩm..."
          className="
          px-4
          py-2
          w-64
          rounded-l-md
          border-2 border-yellow-400
          bg-gray-100 text-gray-900
          placeholder-yellow-600
          focus:outline-none
          focus:ring-4 focus:ring-yellow-300
          shadow-lg
          transition
          duration-300
          ease-in-out
          h-10
          "
          value={keyword}//Liên kết giá trị hiển thị trong ô input với biến keyword trong React state, giúp đồng bộ hóa dữ liệu giữa giao diện và logic.
          onChange={(e) => setKeyword(e.target.value)}//Cập nhật biến keyword trong React state mỗi khi người dùng nhập liệu vào ô input, giúp lưu trữ giá trị hiện tại của ô tìm kiếm.
        />
        <button
          type="submit"
          className="
          bg-yellow-500
          px-6
          rounded-r-md
          hover:bg-yellow-600
          shadow-lg
          transition
          duration-300
          ease-in-out
          h-10
          flex items-center justify-center"
        >
          Tìm
        </button>
      </form>

      {/* Giỏ hàng */}
      <Link to="/cart" className="
        ml-4
        px-4 py-2
        border border-yellow-400
        rounded-md
        bg-yellow-500
        text-white
        font-semibold
        shadow-md
        hover:bg-yellow-600
        transition
        duration-300
        ease-in-out
        inline-block
        select-none">
        Giỏ hàng
      </Link>
       {user ? (
        <>
          <Link to="/userprofile" className="ml-4">
            Tài khoản ({user.name})
          </Link>
        </>
      ) : (
        <>
          <Link to="/login" className="ml-4">Đăng nhập</Link>
          <Link to="/register" className="ml-4">Đăng ký</Link>
        </>
      )}
    </div>
  );
}
export default Navbar;
