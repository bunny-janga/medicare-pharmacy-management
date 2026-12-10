import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeFavorite } from "../features/favoriteSlice";
import { addToCart } from "../features/cartSlice";
import { FALLBACK_IMAGE } from "../components/MedicineCard";

function Favorites() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const favorites = useSelector((state) => state.favorites);

  return (
    <div className="wishlist-container">
      <h1 className="page-title">Favorite Medicines ({favorites.length})</h1>
      {favorites.length === 0 ? (
        <div className="empty-wishlist">
          <h2>No Favorite Medicines</h2>
          <p>Bookmark frequently prescribed or essential medicines from the catalog.</p>
        </div>
      ) : (
        <div className="wishlist-grid">
          {favorites.map((med) => (
            <div key={med.id} className="wishlist-card">
              <img
                src={med.image || FALLBACK_IMAGE}
                alt={med.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
              <div className="wishlist-content">
                <h2>{med.name}</h2>
                <p><strong>Manufacturer:</strong> {med.manufacturer}</p>
                <p><strong>Category:</strong> {med.category} • {med.dosageForm} ({med.strength})</p>
                <p><strong>Stock:</strong> {med.stock} Units | <strong>Expiry:</strong> {med.expiryDate}</p>
                <p><strong>Price:</strong> ₹{med.price} | ★ {med.rating}</p>

                <div className="commerce-actions" style={{ padding: "10px 0 0" }}>
                  <button
                    className="cart-btn"
                    onClick={() => {
                      dispatch(addToCart(med));
                      alert(`${med.name} added to cart!`);
                    }}
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    className="buy-btn"
                    onClick={() => {
                      dispatch(addToCart(med));
                      navigate("/cart");
                    }}
                  >
                    ⚡ Buy Now
                  </button>
                </div>

                <button
                  className="remove-fav-btn"
                  onClick={() => dispatch(removeFavorite(med.id))}
                >
                  Remove from Favorites
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
