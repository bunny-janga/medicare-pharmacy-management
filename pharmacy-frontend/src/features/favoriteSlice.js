import { createSlice } from "@reduxjs/toolkit";

function loadFavorites() {
  try {
    const saved = localStorage.getItem("favoriteMedicines");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

const favoriteSlice = createSlice({
  name: "favorites",
  initialState: loadFavorites(),
  reducers: {
    addFavorite: (state, action) => {
      const exists = state.find((med) => med.id === action.payload.id);
      if (!exists) {
        state.push(action.payload);
        localStorage.setItem("favoriteMedicines", JSON.stringify(state));
        alert("Added to Favorite Medicines");
      } else {
        alert("Already in Favorites");
      }
    },
    removeFavorite: (state, action) => {
      const updated = state.filter((med) => med.id !== action.payload);
      localStorage.setItem("favoriteMedicines", JSON.stringify(updated));
      return updated;
    }
  }
});

export const { addFavorite, removeFavorite } = favoriteSlice.actions;
export default favoriteSlice.reducer;
