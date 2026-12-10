import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function getStoredUser() {
  try {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function Navbar() {
  const user = getStoredUser();
  const favorites = useSelector((state) => state.favorites);
  const cart = useSelector((state) => state.cart);
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav>
      <Link to="/" className="brand-logo">✚ MediCare Pharmacy</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/medicines">Medicines</Link>
        <Link to="/favorites">Favorites ({favorites.length})</Link>
        <Link to="/cart" className="nav-cart-pill">🛒 Cart ({totalCartItems})</Link>
        <Link to="/orders">Orders</Link>

        {!user ? (
          <>
            <Link to="/signup">Signup</Link>
            <Link to="/login">Login</Link>
          </>
        ) : (
          <Link to="/logout">Logout ({user.name})</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
