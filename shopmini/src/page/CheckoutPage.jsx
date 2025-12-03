import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext.js";
import { useNavigate } from "react-router-dom";

export default function CheckoutPage() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, setCart, user } 
    = useContext(CartContext);
  const navigate = useNavigate();
  const [shipping, setShipping] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    note: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");// cod = thanh toán khi nhận hàng
  const [coupon, setCoupon] = useState("");// mã giảm giá
  const [discount, setDiscount] = useState(0);// số tiền giảm giá
  const [loading, setLoading] = useState(false);// trạng thái đặt hàng

  // Tính toán tổng đơn hàng

  const itemsSubtotal = cart.reduce((s, it) => s + it.price * it.quantity, 0);// tổng tiền hàng
  const shippingFee = itemsSubtotal > 500000 ? 0 : 30000;// phí vận chuyển
  const total = Math.max(0, itemsSubtotal + shippingFee - discount);// tổng thanh toán


   // Kiểm tra đăng nhập — nếu chưa login thì không cho vào thanh toán
  if (!user) {
    return (
      <div className="max-w-xl mx-auto p-6 text-center">
        <h2 className="text-xl font-semibold mb-3 text-red-600">Bạn chưa đăng nhập</h2>
        <p className="text-gray-700 mb-4">Vui lòng đăng nhập để tiếp tục thanh toán.</p>

        <button
          onClick={() => navigate("/login")}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Đăng nhập ngay
        </button>
      </div>
    );
  }

  function formatVND(n) {
    return n.toLocaleString("vi-VN") + " ₫";
  }// định dạng tiền VND

  function handleChange(e) {
    const { name, value } = e.target;
    setShipping((p) => ({ ...p, [name]: value }));
  }// cập nhật thông tin giao hàng

  function applyCoupon() {
    if (coupon.trim().toLowerCase() === "freeship") {
      setDiscount(shippingFee);
      alert("Áp dụng mã freeship — miễn phí vận chuyển");
      return;
    }// mã freeship

    if (coupon.trim().toLowerCase() === "sale10") {
      const d = Math.round(itemsSubtotal * 0.1);
      setDiscount(d);
      alert("Áp dụng mã sale10 — giảm 10%");
      return;
    }// mã sale10

    alert("Mã giảm giá không hợp lệ.");
  }// áp dụng mã giảm giá

  function updateQty(id, qty) {
    if (qty < 1) return;
    if (qty > 1) increaseQuantity(id);
    else decreaseQuantity(id);
  }// cập nhật số lượng sản phẩm

  function removeItem(id) {
    removeFromCart(id);
  }// xóa sản phẩm khỏi giỏ hàng

  async function handlePlaceOrder(e) {
    e.preventDefault();// ngăn chặn reload trang

    // Validate thông tin
    if (!shipping.name || !shipping.phone || !shipping.address || !shipping.city) {
      alert("Vui lòng nhập đầy đủ thông tin giao hàng.");
      return;
    }// kiểm tra thông tin giao hàng

    if (cart.length === 0) {
      alert("Giỏ hàng trống.");
      return;
    }

    setLoading(true);// bắt đầu đặt hàng

    // Mô phỏng gọi API đặt hàng  

    try {
      await new Promise((res) => setTimeout(res, 900));
      alert(`Đặt hàng thành công! Tổng: ${formatVND(total)}`);

      setCart([]);
      setDiscount(0);
      setCoupon("");
      navigate("/");
    } catch (err) {
      console.error("lỗi thực tế:",err);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-6">Thanh toán</h1>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Form giao hàng */}
        <form className="bg-white rounded-xl shadow-sm p-6" onSubmit={handlePlaceOrder}>
          <h2 className="text-lg font-medium mb-4">Thông tin giao hàng</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input name="name" value={shipping.name} onChange={handleChange}
              placeholder="Họ và tên" className="border px-3 py-2 rounded" />
            <input name="phone" value={shipping.phone} onChange={handleChange}
              placeholder="Số điện thoại" className="border px-3 py-2 rounded" />
          </div>

          <div className="mt-3">
            <input name="address" value={shipping.address} onChange={handleChange}
              placeholder="Địa chỉ cụ thể" className="border w-full px-3 py-2 rounded" />
          </div>

          <div className="mt-3">
            <input name="city" value={shipping.city} onChange={handleChange}
              placeholder="Tỉnh/Thành phố" className="border w-full px-3 py-2 rounded" />
          </div>

          <div className="mt-3">
            <textarea name="note" value={shipping.note} onChange={handleChange}
              placeholder="Ghi chú (không bắt buộc)"
              className="border w-full px-3 py-2 rounded h-20" />
          </div>

          <h2 className="text-lg font-medium mt-6 mb-3">Phương thức thanh toán</h2>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input type="radio" name="payment" checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")} />
              <span>Thanh toán khi nhận hàng (COD)</span>
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" name="payment" checked={paymentMethod === "card"}
                onChange={() => setPaymentMethod("card")} />
              <span>Thẻ / Chuyển khoản (demo)</span>
            </label>
          </div>

          {paymentMethod === "card" && (
            <div className="mt-4 bg-gray-50 p-3 rounded">
              <p className="text-sm text-gray-600 mb-2">Thông tin thẻ (demo)</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input placeholder="Số thẻ" className="border px-3 py-2 rounded" />
                <input placeholder="MM/YY" className="border px-3 py-2 rounded" />
                <input placeholder="CVC" className="border px-3 py-2 rounded" />
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center gap-3">
            <input value={coupon} onChange={(e) => setCoupon(e.target.value)}
              placeholder="Mã giảm giá" className="border px-3 py-2 rounded" />
            <button type="button" onClick={applyCoupon}
              className="px-4 py-2 bg-blue-600 text-white rounded">
              Áp dụng
            </button>
          </div>

          <button type="submit" disabled={loading}
            className="mt-6 w-full py-3 bg-green-600 text-white rounded font-semibold disabled:opacity-60">
            {loading ? "Đang xử lý..." : `Đặt hàng — ${formatVND(total)}`}
          </button>
        </form>

        {/* Order summary */}
        <aside className="bg-white rounded-xl shadow-sm p-6 h-fit">
          <h2 className="text-lg font-medium mb-4">Đơn hàng của bạn</h2>

          <div className="space-y-4">
            {cart.length === 0 ? (
              <p className="text-gray-500">Giỏ hàng trống.</p>
            ) : (
              cart.map((it) => (
                <div key={it.id} className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">{it.name}</div>
                    <div className="text-sm text-gray-500">
                      {formatVND(it.price)} x {it.quantity}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input type="number" min={1} value={it.quantity}
                      onChange={(e) => updateQty(it.id, Number(e.target.value))}
                      className="w-20 border px-2 py-1 rounded text-center" />
                    <button onClick={() => removeItem(it.id)}
                      className="text-red-500 text-sm">Xoá</button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="border-t my-4" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Tạm tính</span>
              <span>{formatVND(itemsSubtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Phí vận chuyển</span>
              <span>{shippingFee === 0 ? "Miễn phí" : formatVND(shippingFee)}</span>
            </div>
            <div className="flex justify-between">
              <span>Giảm</span>
              <span>-{formatVND(discount)}</span>
            </div>
          </div>

          <div className="border-t my-4" />

          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-500">Tổng thanh toán</div>
              <div className="text-2xl font-semibold">{formatVND(total)}</div>
            </div>
            <div className="text-right text-sm text-gray-500">
              Thanh toán: {paymentMethod === "cod" ? "COD" : "Thẻ/Chuyển khoản"}
            </div>
          </div>

          <div className="mt-4 text-xs text-gray-500">
            * Hóa đơn sẽ được gửi qua thông tin bạn cung cấp (demo)
          </div>
        </aside>
      </div>
    </div>
  );
}
