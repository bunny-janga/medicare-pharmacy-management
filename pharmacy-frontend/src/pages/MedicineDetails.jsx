import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import api from "../services/api";
import { addToCart } from "../features/cartSlice";
import { addFavorite } from "../features/favoriteSlice";
import { FALLBACK_IMAGE } from "../components/MedicineCard";

function MedicineDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [medicine, setMedicine] = useState(null);

  useEffect(() => {
    getMedicine();
  }, [id]);

  async function getMedicine() {
    try {
      const response = await api.get(`/medicines/${id}`);
      setMedicine(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  if (!medicine) return <h2>Loading...</h2>;

  return (
    <div className="details">
      <Link to="/medicines" className="add-btn">← Back to Inventory</Link>
      <img
        src={medicine.image || FALLBACK_IMAGE}
        alt={medicine.name}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = FALLBACK_IMAGE;
        }}
      />
      <h1>{medicine.name}</h1>
      <p>{medicine.description}</p>

      <div className="details-buy-bar">
        <button
          className="cart-btn"
          onClick={() => {
            dispatch(addToCart(medicine));
            alert(`${medicine.name} added to cart!`);
          }}
        >
          🛒 Add to Cart
        </button>
        <button
          className="buy-btn"
          onClick={() => {
            dispatch(addToCart(medicine));
            navigate("/cart");
          }}
        >
          ⚡ Buy Now (₹{medicine.price})
        </button>
        <button
          className="wishlist-inline-btn"
          onClick={() => dispatch(addFavorite(medicine))}
        >
          ❤ Save to Favorites
        </button>
      </div>

      <h3>Manufacturer</h3>
      <p>{medicine.manufacturer}</p>
      <h3>Category</h3>
      <p>{medicine.category}</p>
      <h3>Dosage & Strength</h3>
      <p>{medicine.dosageForm} - {medicine.strength}</p>
      <h3>Prescription Status</h3>
      <p>{medicine.prescriptionRequired ? "Required (Rx)" : "Over-the-Counter (OTC)"}</p>
      <h3>Expiry Date</h3>
      <p>{medicine.expiryDate}</p>
      <h3>Available Stock</h3>
      <p>{medicine.stock} Units Available</p>
      <h3>Price</h3>
      <p>₹{medicine.price} ({medicine.currency || "INR"})</p>
      <h3>Rating</h3>
      <p>★ {medicine.rating}</p>
      <h3>Key Highlights</h3>
      <ul>
        {medicine.features?.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
    </div>
  );
}

export default MedicineDetails;
