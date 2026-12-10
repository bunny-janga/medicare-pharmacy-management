import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFavorite } from "../features/favoriteSlice";
import { addToCart } from "../features/cartSlice";
import api from "../services/api";

export const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
      <rect width="600" height="360" fill="#ecfdf5"/>
      <rect x="215" y="135" width="170" height="90" rx="45" fill="#0d9488"/>
      <path d="M300 135 H340 A45 45 0 0 1 340 225 H300 Z" fill="#10b981"/>
      <text x="300" y="275" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#064e3b" text-anchor="middle">MediCare Pharmacy</text>
    </svg>`
  );

function getStoredUser() {
  try {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function isExpiringSoon(expiryDate) {
  if (!expiryDate) return false;
  const diffDays = (new Date(expiryDate) - new Date()) / (1000 * 60 * 60 * 24);
  return diffDays <= 90;
}

function MedicineCard({ medicine, onDelete, onRestock }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = getStoredUser();
  const nearExpiry = isExpiringSoon(medicine.expiryDate);

  async function handleQuickRestock() {
    const newStock = Number(medicine.stock) + 10;
    await api.patch(`/medicines/${medicine.id}`, { stock: newStock });
    if (onRestock) {
      onRestock(medicine.id, newStock);
    }
  }

  return (
    <div className="card">
      <div className="card-img-wrap">
        <img
          src={medicine.image || FALLBACK_IMAGE}
          alt={medicine.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
        <span className={`floating-rx ${medicine.prescriptionRequired ? "rx-badge" : "otc-badge"}`}>
          {medicine.prescriptionRequired ? "Rx Required" : "OTC Safe"}
        </span>
      </div>

      <div className="card-body">
        <div className="card-meta-top">
          <span className="badge category-badge">{medicine.category}</span>
          <span className="rating-pill">★ {medicine.rating}</span>
        </div>

        <h3>{medicine.name}</h3>
        <p className="manufacturer">{medicine.manufacturer}</p>

        <div className="specs-box">
          <div>
            <span>Dosage</span>
            <strong>{medicine.dosageForm || "Tablet"} ({medicine.strength || "Standard"})</strong>
          </div>
          <div>
            <span>Expiry</span>
            <strong className={nearExpiry ? "low-stock" : ""}>
              {medicine.expiryDate || "2027-12-31"} {nearExpiry ? "⚠️ Soon" : ""}
            </strong>
          </div>
          <div>
            <span>Availability</span>
            <strong className={medicine.stock <= 20 ? "low-stock" : "in-stock"}>
              {medicine.stock} Units {medicine.stock <= 20 ? "• Low" : "• In Stock"}
            </strong>
          </div>
        </div>

        <div className="price-row">
          <span className="price-tag">₹{medicine.price}</span>
          <span className="budget-tag">{medicine.budget} Tier</span>
        </div>
      </div>

      {/* CART & BUY ACTIONS */}
      <div className="commerce-actions">
        <button
          className="cart-btn"
          disabled={medicine.stock <= 0}
          onClick={() => {
            dispatch(addToCart(medicine));
            alert(`${medicine.name} added to cart!`);
          }}
        >
          🛒 Add to Cart
        </button>
        <button
          className="buy-btn"
          disabled={medicine.stock <= 0}
          onClick={() => {
            dispatch(addToCart(medicine));
            navigate("/cart");
          }}
        >
          ⚡ Buy Now
        </button>
      </div>

      {/* VIEW / RESTOCK / CRUD / FAVORITE ACTIONS */}
      <div className="card-actions">
        <Link className="view-btn" to={`/medicines/${medicine.id}`}>
          Details
        </Link>
        {user && (
          <>
            <button className="restock-btn" onClick={handleQuickRestock}>
              +10 Stock
            </button>
            <Link className="edit-btn" to={`/edit-medicine/${medicine.id}`}>
              Edit
            </Link>
            <button className="delete-btn" onClick={() => onDelete(medicine.id)}>
              Delete
            </button>
          </>
        )}
      </div>

      <button
        className="wishlist-btn"
        onClick={() => dispatch(addFavorite(medicine))}
      >
        ❤ Save to Favorites
      </button>
    </div>
  );
}

export default MedicineCard;
