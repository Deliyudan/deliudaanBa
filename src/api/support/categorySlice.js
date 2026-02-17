import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

/* =========================
   ENV
========================= */
const ADMIN_API = import.meta.env.VITE_ADMIN_API;

/* =========================
   AUTH HEADER
========================= */
const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token
    ? { Authorization: `Bearer ${token}` }
    : {};
};

/* =========================
   GET CATEGORIES
   GET: /category
========================= */
export const fetchCategories = createAsyncThunk(
  "category/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `${ADMIN_API}/category`,
        { headers: getAuthHeader() }
      );
      return res.data.data.data; // ✅ array of categories
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.error || "Failed to fetch categories"
      );
    }
  }
);

/* =========================
   GET SUB-CATEGORIES BY CATEGORY ID
   GET: /sub/category?category_id={category_id}
========================= */
export const fetchSubCategories = createAsyncThunk(
  "category/fetchSubCategories",
  async (category_id, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `${ADMIN_API}/sub/category`,
        { 
          headers: getAuthHeader(),
          params: { category_id }
        }
      );
      
      console.log("Sub-categories API response:", res.data);
      
      // ✅ Fix: Check the actual response structure
      let subCategoriesArray = [];
      
      if (res.data.data && Array.isArray(res.data.data)) {
        // Case 1: Direct array
        subCategoriesArray = res.data.data;
      } else if (res.data.data && res.data.data.data && Array.isArray(res.data.data.data)) {
        // Case 2: Nested structure
        subCategoriesArray = res.data.data.data;
      }
      
      return {
        category_id,
        subCategories: subCategoriesArray
      };
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.error || "Failed to fetch sub-categories"
      );
    }
  }
);

/* =========================
   ADD CATEGORY
   POST: /category
   Payload:
   {
     category_name,
     ticket_type
   }
========================= */
export const addCategory = createAsyncThunk(
  "category/add",
  async (
    { category_name, ticket_type },
    { rejectWithValue }
  ) => {
    try {
      const res = await axios.post(
        `${ADMIN_API}/category`,
        {
          category_name,
          ticket_type,
        },
        { headers: getAuthHeader() }
      );
      return res.data.data; // newly created category
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.error || "Failed to add category"
      );
    }
  }
);

/* =========================
   ADD SUB-CATEGORY
   POST: /sub/category
   Payload:
   {
     category_id,
     sub_category_name,
     ticket_type
   }
========================= */
export const addSubCategory = createAsyncThunk(
  "category/addSubCategory",
  async (
    { category_id, sub_category_name, ticket_type },
    { rejectWithValue }
  ) => {
    try {
      const res = await axios.post(
        `${ADMIN_API}/sub/category`,
        {
          category_id,
          sub_category_name,
          ticket_type,
        },
        { headers: getAuthHeader() }
      );
      return res.data.data; // newly created sub-category
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.error || "Failed to add sub-category"
      );
    }
  }
);

/* =========================
   SLICE
========================= */
const categorySlice = createSlice({
  name: "category",

  initialState: {
    list: [],          // ✅ categories array
    subCategories: {}, // Store sub-categories by category_id
    loading: false,    // GET categories loading
    subLoading: false, // GET sub-categories loading
    addLoading: false, // POST category loading
    addSubLoading: false, // POST sub-category loading
    error: null,
    addError: null,
    subError: null,
    addSubError: null,
  },

  reducers: {
    clearCategoryError(state) {
      state.error = null;
      state.addError = null;
      state.subError = null;
      state.addSubError = null;
    },
    clearSubCategories(state, action) {
      const category_id = action.payload;
      if (category_id) {
        delete state.subCategories[category_id];
      } else {
        state.subCategories = {};
      }
    }
  },

  extraReducers: (builder) => {
    builder

      /* -------- GET CATEGORIES -------- */
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload || [];
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* -------- GET SUB-CATEGORIES -------- */
      .addCase(fetchSubCategories.pending, (state) => {
        state.subLoading = true;
        state.subError = null;
      })
      .addCase(fetchSubCategories.fulfilled, (state, action) => {
        state.subLoading = false;
        const { category_id, subCategories } = action.payload;
        state.subCategories[category_id] = subCategories;
      })
      .addCase(fetchSubCategories.rejected, (state, action) => {
        state.subLoading = false;
        state.subError = action.payload;
      })

      /* -------- ADD CATEGORY -------- */
      .addCase(addCategory.pending, (state) => {
        state.addLoading = true;
        state.addError = null;
      })
      .addCase(addCategory.fulfilled, (state, action) => {
        state.addLoading = false;
        // optional: instantly add into list
        state.list.unshift(action.payload);
      })
      .addCase(addCategory.rejected, (state, action) => {
        state.addLoading = false;
        state.addError = action.payload;
      })

      /* -------- ADD SUB-CATEGORY -------- */
      .addCase(addSubCategory.pending, (state) => {
        state.addSubLoading = true;
        state.addSubError = null;
      })
      .addCase(addSubCategory.fulfilled, (state, action) => {
        state.addSubLoading = false;
        // Add to subCategories for that category
        const subCategory = action.payload;
        const categoryId = subCategory.category_id;
        
        if (state.subCategories[categoryId]) {
          state.subCategories[categoryId].push(subCategory);
        } else {
          state.subCategories[categoryId] = [subCategory];
        }
      })
      .addCase(addSubCategory.rejected, (state, action) => {
        state.addSubLoading = false;
        state.addSubError = action.payload;
      });
  },
});

/* =========================
   EXPORTS
========================= */
export const { clearCategoryError, clearSubCategories } = categorySlice.actions;

// Category selectors
export const selectCategories = (state) => state.category.list;
export const selectCategoryLoading = (state) => state.category.loading;
export const selectAddCategoryLoading = (state) => state.category.addLoading;
export const selectCategoryError = (state) => state.category.error;
export const selectAddCategoryError = (state) => state.category.addError;

// Sub-category selectors
export const selectSubCategories = (categoryId) => (state) => 
  state.category.subCategories[categoryId] || [];
export const selectSubCategoriesLoading = (state) => state.category.subLoading;
export const selectAddSubCategoryLoading = (state) => state.category.addSubLoading;
export const selectSubCategoriesError = (state) => state.category.subError;
export const selectAddSubCategoryError = (state) => state.category.addSubError;

// Helper selector to get sub-categories for selected category
export const selectSubCategoriesForCategory = (categoryId) => (state) => {
  if (!categoryId) return [];
  return state.category.subCategories[categoryId] || [];
};

export default categorySlice.reducer;