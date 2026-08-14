import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  addToCart,
  getCartItems,
  updateCartItem,
  removeCartItem,
} from "../services/cartService";

// Add product to cart
export const addProductToCart = createAsyncThunk(
  "cart/addProductToCart",
  async ({ productId, cartToken }, { rejectWithValue }) => {
    try {
      const data = await addToCart(productId, cartToken);
      return data;
    } catch (err) {
      return rejectWithValue({
        status: err.response?.status,
        data: err.response?.data || "Failed to add product.",
      });
    }
  }
);

// Fetch cart items
export const fetchCartItems = createAsyncThunk(
  "cart/fetchCartItems",
  async ({ cartToken }, { rejectWithValue }) => {
    try {
      const data = await getCartItems(cartToken);
      return data;
    } catch (err) {
      return rejectWithValue({
        status: err.response?.status,
        data: err.response?.data || "Failed to fetch cart.",
      });
    }
  }
);

// Update item quantity
export const updateCartQuantity = createAsyncThunk(
  "cart/updateCartQuantity",
  async ({ itemId, quantity }) => {
    const data = await updateCartItem(itemId, quantity);
    return data; // updated item
  }
);

// Remove item
export const deleteCartItem = createAsyncThunk(
  "cart/deleteCartItem",
  async (itemId) => {
    await removeCartItem(itemId);
    return itemId;
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: { items: [] },
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Add product
      .addCase(addProductToCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(addProductToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.cart = action.payload || { items: [] };
      })

      .addCase(addProductToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // Fetch cart
      .addCase(fetchCartItems.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCartItems.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.cart = action.payload || { items: [] };
      })
      .addCase(fetchCartItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // Update quantity
      .addCase(updateCartQuantity.fulfilled, (state, action) => {
        const index = state.cart.items.findIndex(
          (item) => item.id === action.payload.id
        );
        if (index !== -1) state.cart.items[index] = action.payload;
      })

      // Delete item
      .addCase(deleteCartItem.fulfilled, (state, action) => {
        state.cart.items = state.cart.items.filter(
          (item) => item.id !== action.payload
        );
      });
  },
});

export default cartSlice.reducer;
