import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem } from "./CartItem";

interface CartState {
  items: CartItem[];
  totalQuantity: number;
  totalPrice: number;
}

const getCartItemKey = (item: Pick<CartItem, "cartItemId" | "id" | "size" | "color">) =>
  item.cartItemId || `${item.id}::${item.size || ""}::${item.color || ""}`;

const loadCartFromLocalStorage = (): CartState => {
  try {
    const savedCart = localStorage.getItem("cart");
    if (!savedCart) return { items: [], totalQuantity: 0, totalPrice: 0 };
    const parsed = JSON.parse(savedCart);
    if (Array.isArray(parsed?.items)) {
      parsed.items = parsed.items.map((item: CartItem) => ({
        ...item,
        cartItemId: getCartItemKey(item),
      }));
    }
    return parsed;
  } catch {
    return { items: [], totalQuantity: 0, totalPrice: 0 };
  }
};

const recalculateTotals = (state: CartState) => {
  state.totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);
  state.totalPrice =
    Math.round(
      state.items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100
    ) / 100;
};

const saveCartToLocalStorage = (state: CartState) => {
  localStorage.setItem("cart", JSON.stringify(state));
};

const initialState: CartState = loadCartFromLocalStorage();

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<CartItem>) => {
      const payloadKey = getCartItemKey(action.payload);
      const existingItem = state.items.find(
        (item) => getCartItemKey(item) === payloadKey
      );
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
        existingItem.price = action.payload.price;
      } else {
        state.items.push({ ...action.payload, cartItemId: payloadKey });
      }
      recalculateTotals(state);
      saveCartToLocalStorage(state);
    },

    incres: (state, action: PayloadAction<string>) => {
      const existingItem = state.items.find(
        (item) => getCartItemKey(item) === action.payload || String(item.id) === String(action.payload)
      );
      if (existingItem) {
        existingItem.quantity += 1;
      }
      recalculateTotals(state);
      saveCartToLocalStorage(state);
    },

    decres: (state, action: PayloadAction<string>) => {
      const existingItem = state.items.find(
        (item) => getCartItemKey(item) === action.payload || String(item.id) === String(action.payload)
      );
      if (existingItem && existingItem.quantity > 1) {
        existingItem.quantity -= 1;
      } else if (existingItem) {
        const targetKey = getCartItemKey(existingItem);
        state.items = state.items.filter((item) => getCartItemKey(item) !== targetKey);
      }
      recalculateTotals(state);
      saveCartToLocalStorage(state);
    },

    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => getCartItemKey(item) !== action.payload && String(item.id) !== String(action.payload)
      );
      recalculateTotals(state);
      saveCartToLocalStorage(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      saveCartToLocalStorage(state);
    },
  },
});

export const { addItem, removeItem, incres, decres, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
