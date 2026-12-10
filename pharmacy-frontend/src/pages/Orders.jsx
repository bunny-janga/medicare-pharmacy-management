import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api
      .get("/orders")
      .then((res) => setOrders([...res.data].reverse()))
      .catch((err) => console.log(err));
  }, []);

  const totalRevenue = orders.reduce((sum, ord) => sum + Number(ord.totalAmount || 0), 0);

  return (
    <div className="orders-page">
      <div className="inventory-header">
        <div>
          <h1>📋 Dispensing & Order History</h1>
          <p className="section-sub">
            {orders.length} Completed Orders • Total Billing: ₹{totalRevenue}
          </p>
        </div>
        <button
          className="add-btn"
          style={{ border: "none", cursor: "pointer" }}
          onClick={() => window.print()}
        >
          🖨️ Print Sales Statement
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="empty-wishlist">
          <h2>No Orders Placed Yet</h2>
          <p>Add medicines to your cart and complete checkout to generate bills here.</p>
          <Link to="/medicines" className="add-btn" style={{ marginTop: "20px" }}>
            Go to Medicines
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-top">
                <div>
                  <h3>Invoice #{order.id} — {order.customerName}</h3>
                  <p className="section-sub">
                    📞 {order.phone} • 📍 {order.address} • 🕒 {order.orderedAt}
                  </p>
                </div>
                <div className="order-badge-group">
                  <span className="badge category-badge">{order.paymentMethod}</span>
                  <strong className="price-tag">₹{order.totalAmount}</strong>
                </div>
              </div>

              <div className="order-items-table">
                {order.items?.map((item, index) => (
                  <div key={index} className="order-line">
                    <span>{item.name} × {item.quantity}</span>
                    <strong>₹{item.price * item.quantity}</strong>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
