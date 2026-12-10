import { createSlice } from "@reduxjs/toolkit";

function loadCart() {
  try {
    const saved = localStorage.getItem("pharmacyCart");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("pharmacyCart", JSON.stringify(cart));
}

const cartSlice = createSlice({
  name: "cart",
  initialState: loadCart(),
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.find((med) => med.id === item.id);
      if (existing) {
        if (existing.quantity < item.stock) {
          existing.quantity += 1;
        }
      } else {
        state.push({ ...item, quantity: 1 });
      }
      saveCart(state);
    },
    increaseQty: (state, action) => {
      const item = state.find((med) => med.id === action.payload);
      if (item && item.quantity < item.stock) {
        item.quantity += 1;
        saveCart(state);
      }
    },
    decreaseQty: (state, action) => {
      const idx = state.findIndex((med) => med.id === action.payload);
      if (idx !== -1) {
        if (state[idx].quantity > 1) {
          state[idx].quantity -= 1;
        } else {
          state.splice(idx, 1);
        }
        saveCart(state);
      }
    },
    removeFromCart: (state, action) => {
      const updated = state.filter((med) => med.id !== action.payload);
      saveCart(updated);
      return updated;
    },
    clearCart: () => {
      saveCart([]);
      return [];
    }
  }
});

export const {
  addToCart,
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart
} = cartSlice.actions;
export default cartSlice.reducer;
