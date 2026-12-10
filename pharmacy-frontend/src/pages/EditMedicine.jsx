import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function EditMedicine() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    manufacturer: "",
    category: "Pain Relief",
    budget: "Low",
    dosageForm: "",
    strength: "",
    prescriptionRequired: false,
    price: "",
    stock: "",
    expiryDate: "",
    image: "",
    description: ""
  });

  useEffect(() => {
    getMedicine();
  }, [id]);

  async function getMedicine() {
    const response = await api.get(`/medicines/${id}`);
    setFormData(response.data);
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await api.put(`/medicines/${id}`, {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock)
    });
    navigate("/medicines");
  }

  return (
    <div className="form-container">
      <h2>Edit Medicine</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" value={formData.name} onChange={handleChange} />
        <input type="text" name="manufacturer" value={formData.manufacturer} onChange={handleChange} />
        <select name="category" value={formData.category} onChange={handleChange}>
          <option value="Pain Relief">Pain Relief</option>
          <option value="Antibiotics">Antibiotics</option>
          <option value="Allergy">Allergy</option>
          <option value="Diabetes">Diabetes</option>
          <option value="Cardiac Care">Cardiac Care</option>
          <option value="Gastro Care">Gastro Care</option>
          <option value="Supplements">Supplements</option>
        </select>
        <input type="text" name="dosageForm" placeholder="Dosage Form" value={formData.dosageForm || ""} onChange={handleChange} />
        <input type="text" name="strength" placeholder="Strength" value={formData.strength || ""} onChange={handleChange} />
        <label className="checkbox-row">
          <input type="checkbox" name="prescriptionRequired" checked={!!formData.prescriptionRequired} onChange={handleChange} />
          Prescription Required (Rx)
        </label>
        <input type="number" name="price" value={formData.price} onChange={handleChange} />
        <input type="number" name="stock" value={formData.stock} onChange={handleChange} />
        <input type="date" name="expiryDate" value={formData.expiryDate} onChange={handleChange} />
        <input type="text" name="image" value={formData.image} onChange={handleChange} />
        <textarea name="description" value={formData.description} onChange={handleChange} />
        <button className="submit-btn">Update Medicine</button>
      </form>
    </div>
  );
}

export default EditMedicine;
