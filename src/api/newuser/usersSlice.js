
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// export const ACCOUNT_TYPE_ENUM = ['domestic', 'shop', 'cargo'];

// /* ================= LOCAL BACKEND ================= */
// export const localApi = axios.create({
//   baseURL: import.meta.env.VITE_APP_BASE_API, // http://localhost:8080/v1
//   timeout: 15000,
// });

// /* ================= ADMIN BACKEND ================= */
// export const adminApi = axios.create({
//   baseURL: import.meta.env.VITE_ADMIN_API, // https://dev.admin.evargoservices.in/api/v1
//   timeout: 15000,
// });

// /* ================= TOKEN INTERCEPTOR ================= */
// const attachToken = (config) => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     config.headers = config.headers || {};
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// };

// localApi.interceptors.request.use(attachToken, Promise.reject);
// adminApi.interceptors.request.use(attachToken, Promise.reject);

// function extractErrorMessage(err) {
//   if (err?.response?.data?.message) {
//     const msg = err.response.data.message;
//     return Array.isArray(msg) ? msg.join(', ') : msg;
//   }
//   if (err?.message) return err.message;
//   return 'Something went wrong!';
// }

// function normalizeAccountTypes(list = []) {
//   const lowered = list.map((s) => String(s).toLowerCase());
//   const filtered = lowered.filter((s) => ACCOUNT_TYPE_ENUM.includes(s));
//   return Array.from(new Set(filtered));
// }

// // -------------------- THUNKS --------------------

// export const fetchDefaultPermissions = createAsyncThunk(
//   'users/fetchDefaultPermissions',
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await localApi.get('/account-role-permission/default');
//       return res.data.data;
//     } catch (err) {
//       return rejectWithValue(extractErrorMessage(err));
//     }
//   }
// );

// export const addUser = createAsyncThunk(
//   'users/addUser',
//   async (payload, { rejectWithValue }) => {
//     try {
//       const safePayload = {
//         ...payload,
//         accountPermission: {
//           ...payload.accountPermission,
//           account_type: normalizeAccountTypes(payload?.accountPermission?.account_type),
//           permissions: Array.isArray(payload?.accountPermission?.permissions)
//             ? payload.accountPermission.permissions
//             : [],
//         },
//       };

//       const res = await localApi.post('/setting/add-user', safePayload, {
//         headers: { 'Content-Type': 'application/json' },
//       });
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(extractErrorMessage(err));
//     }
//   }
// );

// // Create user API (handles both user/retailer and distributor)
// export const createUserAPI = createAsyncThunk(
//   'users/createUserAPI',
//   async (payload, { rejectWithValue }) => {
//     try {
//       console.log('Creating user with payload:', payload);

//       // Handle roleCreateNumber based on role
//       let roleCreateNumberValue;

//       if (payload.role === 'user') {
//         roleCreateNumberValue = [];
//       } else if (payload.role === 'distributor') {
//         roleCreateNumberValue = [
//           {
//             role: "user",
//             number: 10
//           }
//         ];
//       } else {
//         roleCreateNumberValue = [
//           {
//             role: payload.role,
//             number: 10
//           }
//         ];
//       }

//       const apiPayload = {
//         ...payload,
//         roleCreateNumber: roleCreateNumberValue
//       };

//       const res = await adminApi.post(
//         '/admin/user',
//         apiPayload
//       );

//       console.log('API Response:', res.data);
//       return res.data;
//     } catch (err) {
      

//       return rejectWithValue(extractErrorMessage(err));
//     }
//   }
// );

// // Edit User API 
// export const editUser = createAsyncThunk(
//   'users/editUser',
//   async ({ id, data }, { rejectWithValue }) => {
//     try {
//       console.log(`Editing user ${id} with data:`, data);

//       const res = await adminApi.put(
//         `/admin/user/${id}`,
//         data,
//         {
//           headers: {
//             'Content-Type': 'application/json'
//           }
//         }
//       );
//       return { id, data: res.data };
//     } catch (err) {

//       return rejectWithValue(extractErrorMessage(err));
//     }
//   }
// );

// //  Status Change API 
// export const changeUserStatus = createAsyncThunk(
//   'users/changeUserStatus',
//   async ({ id, status }, { rejectWithValue }) => {
//     try {
//       console.log(`Changing status for user ${id} to ${status}`);

//       const res = await localApi.put(
//         `/admin/user/change-status/${id}`,
//         { status },
//         {
//           headers: {
//             'Content-Type': 'application/json'
//           }
//         }
//       );

//       console.log('Status change response:', res.data);
//       return { id, status, data: res.data };
//     } catch (err) {

//       return rejectWithValue(extractErrorMessage(err));
//     }
//   }
// );

// //  Fetch retailers with pagination (Updated)
// export const fetchRetailers = createAsyncThunk(
//   'users/fetchRetailers',
//   async ({ page = 1, pageSize = 10, search = '', status = '' } = {}, { rejectWithValue }) => {
//     try {
//       // Build query parameters
//       const params = new URLSearchParams({
//         page: page.toString(),
//         pageSize: pageSize.toString(),
//         role: 'user'
//       });

//       if (search && search.trim() !== '') {
//         params.append('search', search);
//       }

//       if (status && status !== 'all') {
//         params.append('status', status);
//       }

//       const res = await adminApi.get(
//         `/admin/user?${params.toString()}`
//       );

//       // Return both data and pagination info
//       return {
//         data: res.data.data?.data || [],
//         pagination: res.data.data?.pagination || {
//           page: 1,
//           pageSize: 10,
//           totalCount: 0,
//           totalPages: 0,
//           hasNext: false,
//           hasPrevious: false
//         }
//       };
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message);
//     }
//   }
// );

// //  Fetch distributors with pagination
// export const fetchDistributors = createAsyncThunk(
//   'users/fetchDistributors',
//   async ({ page = 1, pageSize = 10, search = '', status = '' } = {}, { rejectWithValue }) => {
//     try {
//       const params = new URLSearchParams({
//         page: page.toString(),
//         pageSize: pageSize.toString(),
//         role: 'distributor'
//       });

//       if (search && search.trim() !== '') {
//         params.append('search', search);
//       }

//       if (status && status !== 'all') {
//         params.append('status', status);
//       }

//       const res = await adminApi.get(
//         `/admin/user?${params.toString()}`
//       );

//       return {
//         data: res.data.data?.data || [],
//         pagination: res.data.data?.pagination || {
//           page: 1,
//           pageSize: 10,
//           totalCount: 0,
//           totalPages: 0,
//           hasNext: false,
//           hasPrevious: false
//         }
//       };
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message);
//     }
//   }
// );

// // -------------------- INITIAL STATE --------------------
// const initialState = {
//   // User/Retailer creation
//   loading: false,
//   error: null,
//   success: false,
//   createdUser: null,

//   // Distributor creation
//   distributorLoading: false,
//   distributorError: null,
//   distributorSuccess: false,
//   createdDistributor: null,

//   // Edit user
//   editLoading: false,
//   editError: null,
//   editSuccess: false,
//   editedUser: null,

//   //  Status change
//   statusChangeLoading: false,
//   statusChangeError: null,
//   statusChangeSuccess: false,

//   // Retailers with pagination
//   retailers: [],
//   retailersLoading: false,
//   retailersError: null,
//   retailersPagination: {
//     page: 1,
//     pageSize: 10,
//     totalCount: 0,
//     totalPages: 0,
//     hasNext: false,
//     hasPrevious: false,
//     currentPageCount: 0
//   },

//   // Distributors with pagination
//   distributors: [],
//   distributorsLoading: false,
//   distributorsError: null,
//   distributorsPagination: {
//     page: 1,
//     pageSize: 10,
//     totalCount: 0,
//     totalPages: 0,
//     hasNext: false,
//     hasPrevious: false,
//     currentPageCount: 0
//   },

//   defaultPermissions: [],
//   permissionsLoading: false,
//   permissionsError: null,
// };

// // -------------------- SLICE --------------------
// const usersSlice = createSlice({
//   name: 'users',
//   initialState,
//   reducers: {
//     resetAddUser(state) {
//       state.loading = false;
//       state.error = null;
//       state.success = false;
//       state.createdUser = null;
//     },
//     resetAddDistributor(state) {
//       state.distributorLoading = false;
//       state.distributorError = null;
//       state.distributorSuccess = false;
//       state.createdDistributor = null;
//     },
//     resetEditUser(state) {
//       state.editLoading = false;
//       state.editError = null;
//       state.editSuccess = false;
//       state.editedUser = null;
//     },
//     //  Status change reset
//     resetChangeUserStatus(state) {
//       state.statusChangeLoading = false;
//       state.statusChangeError = null;
//       state.statusChangeSuccess = false;
//     },
//     // Reset retailers state
//     resetRetailersState(state) {
//       state.retailers = [];
//       state.retailersLoading = false;
//       state.retailersError = null;
//       state.retailersPagination = {
//         page: 1,
//         pageSize: 10,
//         totalCount: 0,
//         totalPages: 0,
//         hasNext: false,
//         hasPrevious: false,
//         currentPageCount: 0
//       };
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Default permissions
//       .addCase(fetchDefaultPermissions.pending, (state) => {
//         state.permissionsLoading = true;
//         state.permissionsError = null;
//       })
//       .addCase(fetchDefaultPermissions.fulfilled, (state, action) => {
//         state.permissionsLoading = false;
//         state.defaultPermissions = action.payload;
//       })
//       .addCase(fetchDefaultPermissions.rejected, (state, action) => {
//         state.permissionsLoading = false;
//         state.permissionsError = action.payload || 'Failed to fetch permissions';
//       })

//       // addUser (old)
//       .addCase(addUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//         state.success = false;
//       })
//       .addCase(addUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.success = true;
//         state.createdUser = action.payload;
//       })
//       .addCase(addUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Something went wrong!';
//       })

//       // createUserAPI (handles both user and distributor)
//       .addCase(createUserAPI.pending, (state, action) => {
//         const isDistributor = action.meta?.arg?.role === 'distributor';

//         if (isDistributor) {
//           state.distributorLoading = true;
//           state.distributorError = null;
//           state.distributorSuccess = false;
//         } else {
//           state.loading = true;
//           state.error = null;
//           state.success = false;
//         }
//       })
//       .addCase(createUserAPI.fulfilled, (state, action) => {
//         const isDistributor = action.meta?.arg?.role === 'distributor';

//         if (isDistributor) {
//           state.distributorLoading = false;
//           state.distributorSuccess = true;
//           state.createdDistributor = action.payload;
//         } else {
//           state.loading = false;
//           state.success = true;
//           state.createdUser = action.payload;
//         }
//       })
//       .addCase(createUserAPI.rejected, (state, action) => {
//         const isDistributor = action.meta?.arg?.role === 'distributor';

//         if (isDistributor) {
//           state.distributorLoading = false;
//           state.distributorError = action.payload || 'Failed to create distributor';
//         } else {
//           state.loading = false;
//           state.error = action.payload || 'Failed to create user';
//         }
//       })

//       // editUser
//       .addCase(editUser.pending, (state) => {
//         state.editLoading = true;
//         state.editError = null;
//         state.editSuccess = false;
//         state.editedUser = null;
//       })
//       .addCase(editUser.fulfilled, (state, action) => {
//         state.editLoading = false;
//         state.editSuccess = true;
//         state.editedUser = action.payload;
//       })
//       .addCase(editUser.rejected, (state, action) => {
//         state.editLoading = false;
//         state.editError = action.payload || 'Failed to update user';
//       })

//       //  changeUserStatus
//       .addCase(changeUserStatus.pending, (state) => {
//         state.statusChangeLoading = true;
//         state.statusChangeError = null;
//         state.statusChangeSuccess = false;
//       })
//       .addCase(changeUserStatus.fulfilled, (state, action) => {
//         state.statusChangeLoading = false;
//         state.statusChangeSuccess = true;
//       })
//       .addCase(changeUserStatus.rejected, (state, action) => {
//         state.statusChangeLoading = false;
//         state.statusChangeError = action.payload || 'Failed to change status';
//       })

//       //  fetch retailers with pagination
//       .addCase(fetchRetailers.pending, (state) => {
//         state.retailersLoading = true;
//         state.retailersError = null;
//       })
//       .addCase(fetchRetailers.fulfilled, (state, action) => {
//         state.retailersLoading = false;
//         state.retailers = action.payload.data || [];
//         state.retailersPagination = action.payload.pagination || {
//           page: 1,
//           pageSize: 10,
//           totalCount: 0,
//           totalPages: 0,
//           hasNext: false,
//           hasPrevious: false,
//           currentPageCount: 0
//         };
//       })
//       .addCase(fetchRetailers.rejected, (state, action) => {
//         state.retailersLoading = false;
//         state.retailersError = action.payload || 'Failed to fetch retailers';
//       })

//       //  fetch distributors with pagination
//       .addCase(fetchDistributors.pending, (state) => {
//         state.distributorsLoading = true;
//         state.distributorsError = null;
//       })
//       .addCase(fetchDistributors.fulfilled, (state, action) => {
//         state.distributorsLoading = false;
//         state.distributors = action.payload.data || [];
//         state.distributorsPagination = action.payload.pagination || {
//           page: 1,
//           pageSize: 10,
//           totalCount: 0,
//           totalPages: 0,
//           hasNext: false,
//           hasPrevious: false,
//           currentPageCount: 0
//         };
//       })
//       .addCase(fetchDistributors.rejected, (state, action) => {
//         state.distributorsLoading = false;
//         state.distributorsError = action.payload || 'Failed to fetch distributors';
//       });
//   },
// });

// export const {
//   resetAddUser,
//   resetAddDistributor,
//   resetEditUser,
//   resetChangeUserStatus,
//   resetRetailersState
// } = usersSlice.actions;
// export default usersSlice.reducer;

// // -------------------- SELECTORS --------------------
// // User/Retailer selectors
// export const selectAddUserLoading = (s) => s.users.loading;
// export const selectAddUserError = (s) => s.users.error;
// export const selectAddUserSuccess = (s) => s.users.success;
// export const selectCreatedUser = (s) => s.users.createdUser;

// // Distributor selectors
// export const selectAddDistributorLoading = (s) => s.users.distributorLoading;
// export const selectAddDistributorError = (s) => s.users.distributorError;
// export const selectAddDistributorSuccess = (s) => s.users.distributorSuccess;
// export const selectCreatedDistributor = (s) => s.users.createdDistributor;

// // Edit user selectors
// export const selectEditUserLoading = (s) => s.users.editLoading;
// export const selectEditUserError = (s) => s.users.editError;
// export const selectEditUserSuccess = (s) => s.users.editSuccess;
// export const selectEditedUser = (s) => s.users.editedUser;

// //  Status change selectors
// export const selectChangeUserStatusLoading = (s) => s.users.statusChangeLoading;
// export const selectChangeUserStatusError = (s) => s.users.statusChangeError;
// export const selectChangeUserStatusSuccess = (s) => s.users.statusChangeSuccess;

// //  Retailers selectors with pagination
// export const selectRetailers = (s) => s.users.retailers;
// export const selectRetailersLoading = (s) => s.users.retailersLoading;
// export const selectRetailersError = (s) => s.users.retailersError;
// export const selectRetailersPagination = (s) => s.users.retailersPagination;

// //  Distributors selectors with pagination
// export const selectDistributors = (s) => s.users.distributors;
// export const selectDistributorsLoading = (s) => s.users.distributorsLoading;
// export const selectDistributorsError = (s) => s.users.distributorsError;
// export const selectDistributorsPagination = (s) => s.users.distributorsPagination;

// // Default permissions selectors
// export const selectDefaultPermissions = (s) => s.users.defaultPermissions;
// export const selectPermissionsLoading = (s) => s.users.permissionsLoading;
// export const selectPermissionsError = (s) => s.users.permissionsError;


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const ACCOUNT_TYPE_ENUM = ['domestic', 'shop', 'cargo'];

/* ================= LOCAL BACKEND ================= */
export const localApi = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API, // http://localhost:8080/v1
  timeout: 15000,
});

/* ================= ADMIN BACKEND ================= */
export const adminApi = axios.create({
  baseURL: import.meta.env.VITE_ADMIN_API,// https://dev.admin.evargoservices.in/api/v1
  timeout: 15000,
});

/* ================= TOKEN INTERCEPTOR ================= */
const attachToken = (config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

localApi.interceptors.request.use(attachToken, Promise.reject);
adminApi.interceptors.request.use(attachToken, Promise.reject);

function extractErrorMessage(err) {
  if (err?.response?.data?.message) {
    const msg = err.response.data.message;
    return Array.isArray(msg) ? msg.join(', ') : msg;
  }
  if (err?.message) return err.message;
  return 'Something went wrong!';
}

function normalizeAccountTypes(list = []) {
  const lowered = list.map((s) => String(s).toLowerCase());
  const filtered = lowered.filter((s) => ACCOUNT_TYPE_ENUM.includes(s));
  return Array.from(new Set(filtered));
}

// -------------------- THUNKS --------------------

export const fetchDefaultPermissions = createAsyncThunk(
  'users/fetchDefaultPermissions',
  async (_, { rejectWithValue }) => {
    try {
      const res = await localApi.get('/account-role-permission/default');
      return res.data.data;
    } catch (err) {
      return rejectWithValue(extractErrorMessage(err));
    }
  }
);

export const addUser = createAsyncThunk(
  'users/addUser',
  async (payload, { rejectWithValue }) => {
    try {
      const safePayload = {
        ...payload,
        accountPermission: {
          ...payload.accountPermission,
          account_type: normalizeAccountTypes(payload?.accountPermission?.account_type),
          permissions: Array.isArray(payload?.accountPermission?.permissions)
            ? payload.accountPermission.permissions
            : [],
        },
      };

      const res = await localApi.post('/setting/add-user', safePayload, {
        headers: { 'Content-Type': 'application/json' },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(extractErrorMessage(err));
    }
  }
);

// Create user API (handles both user/retailer and distributor)
export const createUserAPI = createAsyncThunk(
  'users/createUserAPI',
  async (payload, { rejectWithValue }) => {
    try {
      console.log('Creating user with payload:', payload);

      // Handle roleCreateNumber based on role
      let roleCreateNumberValue;

      if (payload.role === 'user') {
        roleCreateNumberValue = [];
      } else if (payload.role === 'distributor') {
        roleCreateNumberValue = [
          {
            role: "user",
            number: 10
          }
        ];
      } else {
        roleCreateNumberValue = [
          {
            role: payload.role,
            number: 10
          }
        ];
      }

      const apiPayload = {
        ...payload,
        roleCreateNumber: roleCreateNumberValue
      };

      const res = await adminApi.post(
        '/user',
        apiPayload
      );

      console.log('API Response:', res.data);
      return res.data;
    } catch (err) {
      return rejectWithValue(extractErrorMessage(err));
    }
  }
);

// Edit User API 
export const editUser = createAsyncThunk(
  'users/editUser',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      console.log(`Editing user ${id} with data:`, data);

      const res = await adminApi.put(
        `/user/${id}`,
        data,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
      return { id, data: res.data };
    } catch (err) {
      return rejectWithValue(extractErrorMessage(err));
    }
  }
);

// DELETE User API - Works for both retailers and distributors
export const deleteUser = createAsyncThunk(
  'users/deleteUser',
  async (id, { rejectWithValue }) => {
    try {
      console.log(`Deleting user ${id}`);

      const res = await adminApi.delete(
        `/user/${id}`
      );

      console.log('Delete user response:', res.data);
      return { id, data: res.data };
    } catch (err) {
      console.error('Delete user error:', err);
      return rejectWithValue(extractErrorMessage(err));
    }
  }
);

//  Status Change API 
export const changeUserStatus = createAsyncThunk(
  'users/changeUserStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      console.log(`Changing status for user ${id} to ${status}`);

      const res = await adminApi.put(
        `/user/change-status/${id}`,
        { status },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      console.log('Status change response:', res.data);
      return { id, status, data: res.data };
    } catch (err) {
      return rejectWithValue(extractErrorMessage(err));
    }
  }
);

//  Fetch retailers with pagination (Updated)
export const fetchRetailers = createAsyncThunk(
  'users/fetchRetailers',
  async ({ page = 1, pageSize = 10, search = '', status = '' } = {}, { rejectWithValue }) => {
    try {
      // Build query parameters
      const params = new URLSearchParams({
        page: page.toString(),
        pageSize: pageSize.toString(),
        role: 'user'
      });

      if (search && search.trim() !== '') {
        params.append('search', search);
      }

      if (status && status !== 'all') {
        params.append('status', status);
      }

      const res = await adminApi.get(
        `/user?${params.toString()}`
      );

      // Return both data and pagination info
      return {
        data: res.data.data?.data || [],
        pagination: res.data.data?.pagination || {
          page: 1,
          pageSize: 10,
          totalCount: 0,
          totalPages: 0,
          hasNext: false,
          hasPrevious: false
        }
      };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

//  Fetch distributors with pagination
export const fetchDistributors = createAsyncThunk(
  'users/fetchDistributors',
  async ({ page = 1, pageSize = 10, search = '', status = '' } = {}, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        pageSize: pageSize.toString(),
        role: 'distributor'
      });

      if (search && search.trim() !== '') {
        params.append('search', search);
      }

      if (status && status !== 'all') {
        params.append('status', status);
      }

      const res = await adminApi.get(
        `/user?${params.toString()}`
      );

      return {
        data: res.data.data?.data || [],
        pagination: res.data.data?.pagination || {
          page: 1,
          pageSize: 10,
          totalCount: 0,
          totalPages: 0,
          hasNext: false,
          hasPrevious: false
        }
      };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// -------------------- INITIAL STATE --------------------
const initialState = {
  // User/Retailer creation
  loading: false,
  error: null,
  success: false,
  createdUser: null,

  // Distributor creation
  distributorLoading: false,
  distributorError: null,
  distributorSuccess: false,
  createdDistributor: null,

  // Edit user
  editLoading: false,
  editError: null,
  editSuccess: false,
  editedUser: null,

  // Delete user (works for both retailers and distributors)
  deleteLoading: false,
  deleteError: null,
  deleteSuccess: false,
  deletedUserId: null,

  //  Status change
  statusChangeLoading: false,
  statusChangeError: null,
  statusChangeSuccess: false,

  // Retailers with pagination
  retailers: [],
  retailersLoading: false,
  retailersError: null,
  retailersPagination: {
    page: 1,
    pageSize: 10,
    totalCount: 0,
    totalPages: 0,
    hasNext: false,
    hasPrevious: false,
    currentPageCount: 0
  },

  // Distributors with pagination
  distributors: [],
  distributorsLoading: false,
  distributorsError: null,
  distributorsPagination: {
    page: 1,
    pageSize: 10,
    totalCount: 0,
    totalPages: 0,
    hasNext: false,
    hasPrevious: false,
    currentPageCount: 0
  },

  defaultPermissions: [],
  permissionsLoading: false,
  permissionsError: null,
};

// -------------------- SLICE --------------------
const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    resetAddUser(state) {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.createdUser = null;
    },
    resetAddDistributor(state) {
      state.distributorLoading = false;
      state.distributorError = null;
      state.distributorSuccess = false;
      state.createdDistributor = null;
    },
    resetEditUser(state) {
      state.editLoading = false;
      state.editError = null;
      state.editSuccess = false;
      state.editedUser = null;
    },
    // Delete user reset
    resetDeleteUser(state) {
      state.deleteLoading = false;
      state.deleteError = null;
      state.deleteSuccess = false;
      state.deletedUserId = null;
    },
    //  Status change reset
    resetChangeUserStatus(state) {
      state.statusChangeLoading = false;
      state.statusChangeError = null;
      state.statusChangeSuccess = false;
    },
    // Reset retailers state
    resetRetailersState(state) {
      state.retailers = [];
      state.retailersLoading = false;
      state.retailersError = null;
      state.retailersPagination = {
        page: 1,
        pageSize: 10,
        totalCount: 0,
        totalPages: 0,
        hasNext: false,
        hasPrevious: false,
        currentPageCount: 0
      };
    },
  },
  extraReducers: (builder) => {
    builder
      // Default permissions
      .addCase(fetchDefaultPermissions.pending, (state) => {
        state.permissionsLoading = true;
        state.permissionsError = null;
      })
      .addCase(fetchDefaultPermissions.fulfilled, (state, action) => {
        state.permissionsLoading = false;
        state.defaultPermissions = action.payload;
      })
      .addCase(fetchDefaultPermissions.rejected, (state, action) => {
        state.permissionsLoading = false;
        state.permissionsError = action.payload || 'Failed to fetch permissions';
      })

      // addUser (old)
      .addCase(addUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.createdUser = action.payload;
      })
      .addCase(addUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Something went wrong!';
      })

      // createUserAPI (handles both user and distributor)
      .addCase(createUserAPI.pending, (state, action) => {
        const isDistributor = action.meta?.arg?.role === 'distributor';

        if (isDistributor) {
          state.distributorLoading = true;
          state.distributorError = null;
          state.distributorSuccess = false;
        } else {
          state.loading = true;
          state.error = null;
          state.success = false;
        }
      })
      .addCase(createUserAPI.fulfilled, (state, action) => {
        const isDistributor = action.meta?.arg?.role === 'distributor';

        if (isDistributor) {
          state.distributorLoading = false;
          state.distributorSuccess = true;
          state.createdDistributor = action.payload;
        } else {
          state.loading = false;
          state.success = true;
          state.createdUser = action.payload;
        }
      })
      .addCase(createUserAPI.rejected, (state, action) => {
        const isDistributor = action.meta?.arg?.role === 'distributor';

        if (isDistributor) {
          state.distributorLoading = false;
          state.distributorError = action.payload || 'Failed to create distributor';
        } else {
          state.loading = false;
          state.error = action.payload || 'Failed to create user';
        }
      })

      // editUser
      .addCase(editUser.pending, (state) => {
        state.editLoading = true;
        state.editError = null;
        state.editSuccess = false;
        state.editedUser = null;
      })
      .addCase(editUser.fulfilled, (state, action) => {
        state.editLoading = false;
        state.editSuccess = true;
        state.editedUser = action.payload;
      })
      .addCase(editUser.rejected, (state, action) => {
        state.editLoading = false;
        state.editError = action.payload || 'Failed to update user';
      })

      // deleteUser (works for both retailers and distributors)
      .addCase(deleteUser.pending, (state) => {
        state.deleteLoading = true;
        state.deleteError = null;
        state.deleteSuccess = false;
        state.deletedUserId = null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.deleteLoading = false;
        state.deleteSuccess = true;
        state.deletedUserId = action.payload.id;
        
        // Remove from retailers list if present
        state.retailers = state.retailers.filter(
          (retailer) => retailer._id !== action.payload.id
        );
        
        // Remove from distributors list if present
        state.distributors = state.distributors.filter(
          (distributor) => distributor._id !== action.payload.id
        );
        
        // Update pagination counts
        if (state.retailersPagination.totalCount > 0) {
          state.retailersPagination.totalCount -= 1;
          state.retailersPagination.currentPageCount = state.retailers.length;
        }
        
        if (state.distributorsPagination.totalCount > 0) {
          state.distributorsPagination.totalCount -= 1;
          state.distributorsPagination.currentPageCount = state.distributors.length;
        }
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.deleteLoading = false;
        state.deleteError = action.payload || 'Failed to delete user';
      })

      //  changeUserStatus
      .addCase(changeUserStatus.pending, (state) => {
        state.statusChangeLoading = true;
        state.statusChangeError = null;
        state.statusChangeSuccess = false;
      })
      .addCase(changeUserStatus.fulfilled, (state, action) => {
        state.statusChangeLoading = false;
        state.statusChangeSuccess = true;
        
        // Update retailer status if found
        state.retailers = state.retailers.map(retailer =>
          retailer._id === action.payload.id
            ? { ...retailer, status: action.payload.status }
            : retailer
        );
        
        // Update distributor status if found
        state.distributors = state.distributors.map(distributor =>
          distributor._id === action.payload.id
            ? { ...distributor, status: action.payload.status }
            : distributor
        );
      })
      .addCase(changeUserStatus.rejected, (state, action) => {
        state.statusChangeLoading = false;
        state.statusChangeError = action.payload || 'Failed to change status';
      })

      //  fetch retailers with pagination
      .addCase(fetchRetailers.pending, (state) => {
        state.retailersLoading = true;
        state.retailersError = null;
      })
      .addCase(fetchRetailers.fulfilled, (state, action) => {
        state.retailersLoading = false;
        state.retailers = action.payload.data || [];
        state.retailersPagination = action.payload.pagination || {
          page: 1,
          pageSize: 10,
          totalCount: 0,
          totalPages: 0,
          hasNext: false,
          hasPrevious: false,
          currentPageCount: 0
        };
      })
      .addCase(fetchRetailers.rejected, (state, action) => {
        state.retailersLoading = false;
        state.retailersError = action.payload || 'Failed to fetch retailers';
      })

      //  fetch distributors with pagination
      .addCase(fetchDistributors.pending, (state) => {
        state.distributorsLoading = true;
        state.distributorsError = null;
      })
      .addCase(fetchDistributors.fulfilled, (state, action) => {
        state.distributorsLoading = false;
        state.distributors = action.payload.data || [];
        state.distributorsPagination = action.payload.pagination || {
          page: 1,
          pageSize: 10,
          totalCount: 0,
          totalPages: 0,
          hasNext: false,
          hasPrevious: false,
          currentPageCount: 0
        };
      })
      .addCase(fetchDistributors.rejected, (state, action) => {
        state.distributorsLoading = false;
        state.distributorsError = action.payload || 'Failed to fetch distributors';
      });
  },
});

export const {
  resetAddUser,
  resetAddDistributor,
  resetEditUser,
  resetDeleteUser,
  resetChangeUserStatus,
  resetRetailersState
} = usersSlice.actions;
export default usersSlice.reducer;

// -------------------- SELECTORS --------------------
// User/Retailer selectors
export const selectAddUserLoading = (s) => s.users.loading;
export const selectAddUserError = (s) => s.users.error;
export const selectAddUserSuccess = (s) => s.users.success;
export const selectCreatedUser = (s) => s.users.createdUser;

// Distributor selectors
export const selectAddDistributorLoading = (s) => s.users.distributorLoading;
export const selectAddDistributorError = (s) => s.users.distributorError;
export const selectAddDistributorSuccess = (s) => s.users.distributorSuccess;
export const selectCreatedDistributor = (s) => s.users.createdDistributor;

// Edit user selectors
export const selectEditUserLoading = (s) => s.users.editLoading;
export const selectEditUserError = (s) => s.users.editError;
export const selectEditUserSuccess = (s) => s.users.editSuccess;
export const selectEditedUser = (s) => s.users.editedUser;

// Delete user selectors
export const selectDeleteUserLoading = (s) => s.users.deleteLoading;
export const selectDeleteUserError = (s) => s.users.deleteError;
export const selectDeleteUserSuccess = (s) => s.users.deleteSuccess;
export const selectDeletedUserId = (s) => s.users.deletedUserId;

//  Status change selectors
export const selectChangeUserStatusLoading = (s) => s.users.statusChangeLoading;
export const selectChangeUserStatusError = (s) => s.users.statusChangeError;
export const selectChangeUserStatusSuccess = (s) => s.users.statusChangeSuccess;

//  Retailers selectors with pagination
export const selectRetailers = (s) => s.users.retailers;
export const selectRetailersLoading = (s) => s.users.retailersLoading;
export const selectRetailersError = (s) => s.users.retailersError;
export const selectRetailersPagination = (s) => s.users.retailersPagination;

//  Distributors selectors with pagination
export const selectDistributors = (s) => s.users.distributors;
export const selectDistributorsLoading = (s) => s.users.distributorsLoading;
export const selectDistributorsError = (s) => s.users.distributorsError;
export const selectDistributorsPagination = (s) => s.users.distributorsPagination;

// Default permissions selectors
export const selectDefaultPermissions = (s) => s.users.defaultPermissions;
export const selectPermissionsLoading = (s) => s.users.permissionsLoading;
export const selectPermissionsError = (s) => s.users.permissionsError;