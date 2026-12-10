import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Medicines from "../pages/Medicines";
import MedicineDetails from "../pages/MedicineDetails";
import AddMedicine from "../pages/AddMedicine";
import EditMedicine from "../pages/EditMedicine";
import Favorites from "../pages/Favorites";
import Cart from "../pages/Cart";
import Orders from "../pages/Orders";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Logout from "../pages/Logout";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/medicines" element={<Medicines />} />
      <Route path="/medicines/:id" element={<MedicineDetails />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />
      <Route
        path="/add-medicine"
        element={
          <ProtectedRoute>
            <AddMedicine />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-medicine/:id"
        element={
          <ProtectedRoute>
            <EditMedicine />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
