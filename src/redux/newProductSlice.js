import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../services/newProductService";

/* =============================================
   ASYNC THUNKS  
============================================= */

/* ---------- CATEGORY ---------- */
export const fetchCategories = createAsyncThunk(
  "catalog/fetchCategories",
  async () => await api.getCategories()
);

export const fetchCategoryVendors = createAsyncThunk(
  "catalog/fetchCategoryVendors",
  async (categoryId) => ({
    categoryId,
    vendors: await api.getCategoryVendors(categoryId),
  })
);

const HARDWARE_VENDOR_NAMES = ["rockchip", "allwinner"];

const isHardwareVendor = (vendor) =>
  vendor.category?.name?.toLowerCase() !== "software" &&
  HARDWARE_VENDOR_NAMES.includes(vendor.name?.toLowerCase());

export const fetchCategoryProcessors = createAsyncThunk(
  "catalog/fetchCategoryProcessors",
  async (categoryId) => {
    const vendors = await api.getCategoryVendors(categoryId);
    const hardwareVendors = vendors.filter(isHardwareVendor);
    const vendorSections = await Promise.all(
      hardwareVendors.map(async (vendor) => {
        const processors = await api.getVendorProcessors(vendor.id);
        return {
          vendor,
          processors: processors.map((processor) => ({
            ...processor,
            vendor_id: vendor.id,
            vendor_name: vendor.name,
          })),
        };
      })
    );

    return {
      categoryId,
      vendors: hardwareVendors,
      vendorSections,
      processors: vendorSections.flatMap((section) => section.processors),
    };
  }
);

/* ---------- VENDORS (Standalone) ---------- */
export const fetchAllVendors = createAsyncThunk(
  "catalog/fetchAllVendors",
  async () => await api.getVendors()
);

/* ---------- VENDOR → PROCESSORS ---------- */
export const fetchVendorProcessors = createAsyncThunk(
  "catalog/fetchVendorProcessors",
  async (vendorId) => ({
    vendorId,
    processors: await api.getVendorProcessors(vendorId),
  })
);

/* ---------- PROCESSORS (Standalone) ---------- */
export const fetchAllProcessors = createAsyncThunk(
  "catalog/fetchAllProcessors",
  async () => await api.getProcessors()
);

/* ---------- PROCESSOR → BOARDS + PRODUCTS ---------- */
export const fetchProcessorBoards = createAsyncThunk(
  "catalog/fetchProcessorBoards",
  async (processorId) => ({
    processorId,
    boards: await api.getProcessorBoards(processorId),
  })
);

export const fetchProcessorProducts = createAsyncThunk(
  "catalog/fetchProcessorProducts",
  async (processorId) => ({
    processorId,
    products: await api.getProcessorProducts(processorId),
  })
);

/* ---------- BOARDS (Standalone) ---------- */
export const fetchAllBoards = createAsyncThunk(
  "catalog/fetchAllBoards",
  async () => await api.getBoards()
);

/* ---------- BOARD → PRODUCTS ---------- */
export const fetchBoardProducts = createAsyncThunk(
  "catalog/fetchBoardProducts",
  async (boardId) => ({
    boardId,
    products: await api.getBoardProducts(boardId),
  })
);

/* ---------- PRODUCTS ---------- */
export const fetchAllProducts = createAsyncThunk(
  "catalog/fetchAllProducts",
  async ({ processor_id, ...params }) => {
    const filteredParams = Object.fromEntries(
      Object.entries(params).filter(([_, v]) => v !== "" && v != null)
    );

    return await api.getProductsByProcessor(
      processor_id,
      filteredParams
    );
  }
);





export const fetchSingleProduct = createAsyncThunk(
  "catalog/fetchSingleProduct",
  async (id) => await api.getProduct(id)
);
export const fetchSoftwareVendors = createAsyncThunk(
  "catalog/fetchSoftwareVendors",
  async () => await api.getSoftwareVendors()
);


/* =============================================
   SLICE  
============================================= */

const catalogSlice = createSlice({
  name: "catalog",
  initialState: {
    categories: [],
    vendors: [],
    vendorSections: [],
    processors: [],
    boards: [],
    products: [],
    singleProduct: null,
    softwareVendors: [],

    filters: {
      ram: null,
      cores: null,
      storage: null,
    },
    current_page: 0,
    total_pages: 0,
    count: 0,
    loading: false,
    error: null,
  },

  reducers: {
    clearVendors: (state) => {
      state.vendors = [];
      state.vendorSections = [];
      state.processors = [];
      state.boards = [];
      state.products = [];
      state.current_page = 0;
      state.total_pages = 0;
      state.count = 0;
    },
    clearProcessors: (state) => {
      state.vendorSections = [];
      state.processors = [];
      state.boards = [];
      state.products = [];
      state.current_page = 0;
      state.total_pages = 0;
      state.count = 0;
    },
    clearBoards: (state) => {
      state.boards = [];
      state.products = [];
      state.current_page = 0;
      state.total_pages = 0;
      state.count = 0;
    },
    clearProducts: (state) => {
      state.products = [];
      state.current_page = 0;
      state.total_pages = 0;
      state.count = 0;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    }

  },

  extraReducers: (builder) => {

    /* -------------------------------------- */
    /*              ALL addCase FIRST         */
    /* -------------------------------------- */

    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.loading = false;
      state.categories = action.payload;
    });

    builder.addCase(fetchCategoryVendors.fulfilled, (state, action) => {
      const { categoryId, vendors } = action.payload;
      state.loading = false;
      state.vendors = vendors;

      const category = state.categories.find((c) => c.id === categoryId);
      if (category) category.vendors = vendors;
    });

    builder.addCase(fetchCategoryProcessors.fulfilled, (state, action) => {
      const { categoryId, vendors, vendorSections, processors } = action.payload;
      state.loading = false;
      state.vendors = vendors;
      state.vendorSections = vendorSections;
      state.processors = processors;

      const category = state.categories.find((c) => c.id === categoryId);
      if (category) category.vendors = vendors;
    });

    builder.addCase(fetchAllVendors.fulfilled, (state, action) => {
      state.loading = false;
      state.vendors = action.payload;
    });

    builder.addCase(fetchVendorProcessors.fulfilled, (state, action) => {
      const { vendorId, processors } = action.payload;
      state.loading = false;
      state.processors = processors;

      const vendor = state.vendors.find((v) => v.id === vendorId);
      if (vendor) vendor.processors = processors;
    });

    builder.addCase(fetchAllProcessors.fulfilled, (state, action) => {
      state.loading = false;
      state.processors = action.payload;
    });

    builder.addCase(fetchProcessorBoards.fulfilled, (state, action) => {
      const { processorId, boards } = action.payload;
      state.loading = false;
      state.boards = boards;

      const processor = state.processors.find((p) => p.id === processorId);
      if (processor) processor.boards = boards;
    });

    builder.addCase(fetchProcessorProducts.fulfilled, (state, action) => {
      const { processorId, products } = action.payload;
      state.loading = false;
      state.products = products;

      const processor = state.processors.find((p) => p.id === processorId);
      if (processor) processor.products = products;
    });

    builder.addCase(fetchAllBoards.fulfilled, (state, action) => {
      state.loading = false;
      state.boards = action.payload;
    });

    builder.addCase(fetchBoardProducts.fulfilled, (state, action) => {
      const { boardId, products } = action.payload;
      state.loading = false;
      state.products = products;

      const board = state.boards.find((b) => b.id === boardId);
      if (board) board.products = products;
    })

   .addCase(fetchAllProducts.pending, (state) => {
      state.loading = true;
    })
    .addCase(fetchAllProducts.fulfilled, (state, action) => {
      state.loading = false;

      state.products = action.payload.results || [];

      state.count = action.payload.count;
      state.total_pages = action.payload.total_pages;
      state.current_page = action.payload.current_page;
    })
    .addCase(fetchAllProducts.rejected, (state) => {
      state.loading = false;
    })

      .addCase(fetchSoftwareVendors.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSoftwareVendors.fulfilled, (state, action) => {
        state.loading = false;
        state.softwareVendors = action.payload;
      })
      .addCase(fetchSoftwareVendors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
    builder.addCase(fetchSingleProduct.fulfilled, (state, action) => {
      state.loading = false;
      state.singleProduct = action.payload;
    });



    builder.addMatcher(
      (action) => action.type.startsWith("catalog/") && action.type.endsWith("/pending"),
      (state) => {
        state.loading = true;
        state.error = null;
      }
    );

    builder.addMatcher(
      (action) => action.type.startsWith("catalog/") && action.type.endsWith("/rejected"),
      (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message || "Something went wrong";
      }
    );
  },
});

export const {
  clearVendors,
  clearProcessors,
  clearBoards,
  clearProducts,
  setFilters
} = catalogSlice.actions;

export default catalogSlice.reducer;
