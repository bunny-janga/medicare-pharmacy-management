import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../services/api";
import MedicineCard from "../components/MedicineCard";

function getStoredUser() {
  try {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function Medicines() {
  const [searchParams] = useSearchParams();
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [budget, setBudget] = useState("All");
  const [rxFilter, setRxFilter] = useState("All");
  const [sort, setSort] = useState("");
  const user = getStoredUser();

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (paramCat) setCategory(paramCat);
  }, [searchParams]);

  useEffect(() => {
    getMedicines();
  }, []);

  async function getMedicines() {
    try {
      const response = await api.get("/medicines");
      setMedicines(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteMedicine(id) {
    await api.delete(`/medicines/${id}`);
    setMedicines(medicines.filter((med) => med.id !== id));
  }

  function handleRestockUpdate(id, updatedStock) {
    setMedicines(
      medicines.map((med) => (med.id === id ? { ...med, stock: updatedStock } : med))
    );
  }

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setBudget("All");
    setRxFilter("All");
    setSort("");
  }

  const filteredMedicines = medicines.filter((med) => {
    const searchMatch =
      med.name.toLowerCase().includes(search.toLowerCase()) ||
      med.manufacturer.toLowerCase().includes(search.toLowerCase());
    const categoryMatch = category === "All" || med.category === category;
    const budgetMatch = budget === "All" || med.budget === budget;
    const rxMatch =
      rxFilter === "All" ||
      (rxFilter === "Rx" && med.prescriptionRequired) ||
      (rxFilter === "OTC" && !med.prescriptionRequired);

    return searchMatch && categoryMatch && budgetMatch && rxMatch;
  });

  let finalMedicines = [...filteredMedicines];
  if (sort === "high") {
    finalMedicines.sort((a, b) => b.rating - a.rating);
  } else if (sort === "low") {
    finalMedicines.sort((a, b) => a.rating - b.rating);
  } else if (sort === "stock-low") {
    finalMedicines.sort((a, b) => a.stock - b.stock);
  } else if (sort === "price-low") {
    finalMedicines.sort((a, b) => a.price - b.price);
  }

  return (
    <>
      <div className="inventory-header">
        <div>
          <h1>Pharmacy Inventory</h1>
          <p className="section-sub">
            Showing {finalMedicines.length} of {medicines.length} medicines
          </p>
        </div>

        {user && (
          <Link to="/add-medicine" className="add-btn">
            + Add New Medicine
          </Link>
        )}
      </div>

      <div className="filters-panel">
        <input
          type="text"
          placeholder="Search by medicine name or manufacturer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Pain Relief">Pain Relief</option>
          <option value="Antibiotics">Antibiotics</option>
          <option value="Allergy">Allergy</option>
          <option value="Diabetes">Diabetes</option>
          <option value="Cardiac Care">Cardiac Care</option>
          <option value="Gastro Care">Gastro Care</option>
          <option value="Supplements">Supplements</option>
        </select>

        <select value={budget} onChange={(e) => setBudget(e.target.value)}>
          <option value="All">All Budgets</option>
          <option value="Low">Low Budget</option>
          <option value="Medium">Medium Budget</option>
          <option value="High">High Budget</option>
        </select>

        <select value={rxFilter} onChange={(e) => setRxFilter(e.target.value)}>
          <option value="All">All Types (Rx & OTC)</option>
          <option value="Rx">Prescription Required (Rx)</option>
          <option value="OTC">Over-the-Counter (OTC)</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="high">Rating: High to Low</option>
          <option value="low">Rating: Low to High</option>
          <option value="stock-low">Stock: Low to High</option>
          <option value="price-low">Price: Low to High</option>
        </select>

        {(search || category !== "All" || budget !== "All" || rxFilter !== "All" || sort) && (
          <button className="reset-btn" onClick={resetFilters}>
            Reset
          </button>
        )}
      </div>

      {finalMedicines.length === 0 ? (
        <div className="empty-wishlist">
          <h2>No Matching Medicines Found</h2>
          <p>Try clearing your search term or resetting the active filters.</p>
          <button className="add-btn" style={{ marginTop: "16px", border: "none", cursor: "pointer" }} onClick={resetFilters}>
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="products">
          {finalMedicines.map((medicine) => (
            <MedicineCard
              key={medicine.id}
              medicine={medicine}
              onDelete={deleteMedicine}
              onRestock={handleRestockUpdate}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default Medicines;
