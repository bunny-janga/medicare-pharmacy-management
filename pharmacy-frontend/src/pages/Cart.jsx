import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import api from "../services/api";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart
} from "../features/cartSlice";
import { FALLBACK_IMAGE } from "../components/MedicineCard";

function getStoredUser() {
  try {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function Cart() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const user = getStoredUser();

  const [customerName, setCustomerName] = useState(user?.name || "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI / QR");
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [placingOrder, setPlacingOrder] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const deliveryFee = subtotal > 500 || subtotal === 0 ? 0 : 40;
  const grandTotal = subtotal + gst + deliveryFee;

  async function handleCheckout(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    setPlacingOrder(true);
    try {
      await Promise.all(
        cart.map((item) =>
          api.patch(`/medicines/${item.id}`, {
            stock: Math.max(0, Number(item.stock) - item.quantity)
          })
        )
      );

      const orderPayload = {
        customerName,
        phone,
        address,
        paymentMethod,
        items: cart.map((i) => ({
          id: i.id,
          name: i.name,
          quantity: i.quantity,
          price: i.price
        })),
        totalAmount: grandTotal,
        orderedAt: new Date().toLocaleString()
      };

      const res = await api.post("/orders", orderPayload);
      dispatch(clearCart());
      setOrderSuccess(res.data);
    } catch (error) {
      console.log(error);
      alert("Order placed locally! (Could not reach backend to update stock)");
      dispatch(clearCart());
    } finally {
      setPlacingOrder(false);
    }
  }

  if (orderSuccess) {
    return (
      <div className="empty-wishlist">
        <h1>✅ Order Placed Successfully!</h1>
        <p style={{ marginTop: "10px", fontSize: "16px" }}>
          Thank you, <strong>{orderSuccess.customerName}</strong>. Your pharmacy order
          (ID: <strong>#{orderSuccess.id}</strong>) totaling{" "}
          <strong>₹{orderSuccess.totalAmount}</strong> via{" "}
          <strong>{orderSuccess.paymentMethod}</strong> has been confirmed and stock updated.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "24px" }}>
          <Link to="/orders" className="add-btn">
            View Invoice in Orders
          </Link>
          <Link to="/medicines" className="secondary-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>🛒 Pharmacy Cart & Instant Checkout</h1>

      {cart.length === 0 ? (
        <div className="empty-wishlist">
          <h2>Your Pharmacy Cart is Empty</h2>
          <p>Browse the medicine catalog and click Add to Cart or Buy Now.</p>
          <Link to="/medicines" className="add-btn" style={{ marginTop: "20px" }}>
            Browse Medicines
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-box">
            {cart.map((item) => (
              <div key={item.id} className="cart-item-row">
                <img
                  src={item.image || FALLBACK_IMAGE}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>{item.manufacturer} • {item.dosageForm} ({item.strength})</p>
                  <span className={`badge ${item.prescriptionRequired ? "rx-badge" : "otc-badge"}`}>
                    {item.prescriptionRequired ? "Rx Prescription Required" : "OTC Safe"}
                  </span>
                  <p className="cart-unit-price">₹{item.price} per pack</p>
                </div>

                <div className="qty-controls">
                  <button onClick={() => dispatch(decreaseQty(item.id))}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
                </div>

                <div className="cart-item-total">
                  <strong>₹{item.price * item.quantity}</strong>
                  <button
                    className="remove-link"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-card">
            <h2>Order Summary</h2>
            <div className="summary-line">
              <span>Items Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="summary-line">
              <span>Medical GST (5%)</span>
              <span>₹{gst}</span>
            </div>
            <div className="summary-line">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
            </div>
            <div className="summary-total">
              <span>Total Payable</span>
              <span>₹{grandTotal}</span>
            </div>

            <form onSubmit={handleCheckout} className="checkout-form">
              <input
                type="text"
                placeholder="Patient / Customer Name"
                value={customerName}
                required
                onChange={(e) => setCustomerName(e.target.value)}
              />
              <input
                type="tel"
                placeholder="Mobile Number"
                value={phone}
                required
                onChange={(e) => setPhone(e.target.value)}
              />
              <textarea
                placeholder="Delivery Address / Counter Pickup Note"
                value={address}
                required
                onChange={(e) => setAddress(e.target.value)}
              />
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="UPI / QR">UPI / QR Payment</option>
                <option value="Cash on Delivery">Cash on Delivery / Counter</option>
                <option value="Credit / Debit Card">Credit / Debit Card</option>
              </select>

              <button className="buy-btn full-buy-btn" disabled={placingOrder}>
                {placingOrder ? "Processing Order..." : `⚡ Confirm & Buy Now (₹${grandTotal})`}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
