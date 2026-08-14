import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getProducts } from "../services/newProductService";

/**
 * Fetch ALL products for comparison
 * No filters, no processor-based listing
 */
export const fetchAllCompareProducts = createAsyncThunk(
  "compare/fetchAllCompareProducts",
  async (params = {}, { rejectWithValue }) => {
    try {
      const data = await getProducts(params);
      // if paginated backend
      return data.results ?? data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch products"
      );
    }
  }
);

const compareSlice = createSlice({
  name: "compare",
  initialState: {
    products: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearCompareProducts(state) {
      state.products = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllCompareProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllCompareProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchAllCompareProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCompareProducts } = compareSlice.actions;

export default compareSlice.reducer;
