import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function AddMedicine() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    manufacturer: "",
    category: "Pain Relief",
    budget: "Low",
    dosageForm: "Tablet",
    strength: "",
    prescriptionRequired: false,
    price: "",
    stock: "",
    expiryDate: "",
    rating: 4.5,
    image: "",
    description: ""
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await api.post("/medicines", {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      rating: Number(formData.rating),
      currency: "INR",
      features: ["Quality Tested", "Pharmacy Verified"]
    });
    navigate("/medicines");
  }

  return (
    <div className="form-container">
      <h2>Add New Medicine</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Medicine Name" required onChange={handleChange} />
        <input type="text" name="manufacturer" placeholder="Manufacturer (e.g., Cipla)" required onChange={handleChange} />
        <select name="category" value={formData.category} onChange={handleChange}>
          <option value="Pain Relief">Pain Relief</option>
          <option value="Antibiotics">Antibiotics</option>
          <option value="Allergy">Allergy</option>
          <option value="Diabetes">Diabetes</option>
          <option value="Cardiac Care">Cardiac Care</option>
          <option value="Gastro Care">Gastro Care</option>
          <option value="Supplements">Supplements</option>
        </select>
        <select name="budget" value={formData.budget} onChange={handleChange}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <input type="text" name="dosageForm" placeholder="Dosage Form (Tablet/Syrup/Capsule)" value={formData.dosageForm} onChange={handleChange} />
        <input type="text" name="strength" placeholder="Strength (e.g., 500mg)" required onChange={handleChange} />
        <label className="checkbox-row">
          <input type="checkbox" name="prescriptionRequired" checked={formData.prescriptionRequired} onChange={handleChange} />
          Prescription Required (Rx)
        </label>
        <input type="number" name="price" placeholder="Price (INR)" required onChange={handleChange} />
        <input type="number" name="stock" placeholder="Stock Quantity" required onChange={handleChange} />
        <input type="date" name="expiryDate" required onChange={handleChange} />
        <input type="text" name="image" placeholder="Image URL" required onChange={handleChange} />
        <textarea name="description" placeholder="Usage & Description" required onChange={handleChange} />
        <button className="submit-btn">Add Medicine</button>
      </form>
    </div>
  );
}

export default AddMedicine;
