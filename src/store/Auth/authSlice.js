// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// // ✅ Async thunk: Register User
// export const registerUser = createAsyncThunk(
//   'auth/registerUser',
//   async (userData, { rejectWithValue }) => {
//     try {
//       const response = await axios.post(
//         `${import.meta.env.VITE_APP_BASE_API}/auth/register`,
//         userData
//       );
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response?.data?.message || 'Something went wrong');
//     }
//   }
// );

// // ✅ Async thunk: Login User
// export const loginUser = createAsyncThunk(
//   'auth/loginUser',
//   async (credentials, { rejectWithValue }) => {
//     try {
//       const response = await axios.post(
//         `${import.meta.env.VITE_APP_BASE_API}/auth/login`,
//         credentials,
//         { withCredentials: true }
//       );
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response?.data?.message || 'Something went wrong');
//     }
//   }
// );

// // ✅ Async thunk: Logout User
// export const logoutUser = createAsyncThunk(
//   'auth/logoutUser',
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await axios.post(
//         `${import.meta.env.VITE_APP_BASE_API}/auth/logout`,
//         {},
//         {
//           withCredentials: true, // clears cookie from backend
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem('token')}`
//           }
//         }
//       );
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response?.data?.message || 'Logout failed');
//     }
//   }
// );

// // ✅ Initial State
// const initialState = {
//   token: localStorage.getItem('token') || null,
//   user: null,
//   loading: false,
//   error: null,
//   success: false
// };

// // ✅ Create Slice
// const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     logout: (state) => {
//       state.token = null;
//       state.user = null;
//       localStorage.removeItem('token');
//     },
//     clearAuthState: (state) => {
//       state.user = null;
//       state.token = null;
//       state.loading = false;
//       state.error = null;
//       state.success = false;
//       localStorage.removeItem('token');
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // ✅ Register
//       .addCase(registerUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//         state.success = false;
//       })
//       .addCase(registerUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//         state.success = true;
//       })
//       .addCase(registerUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//         state.success = false;
//       })

//       // ✅ Login
//       .addCase(loginUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.loading = false;
//         if (action.payload?.success) {
//           state.token = action.payload.data.token;
//           localStorage.setItem('token', action.payload.data.token);
//         } else {
//           state.error = action.payload.message || 'Login failed';
//         }
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // ✅ Logout
//       .addCase(logoutUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(logoutUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.token = null;
//         state.user = null;
//         state.success = true;
//         localStorage.removeItem('token');
//       })
//       .addCase(logoutUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   }
// });

// // ✅ Export actions
// export const { logout, clearAuthState } = authSlice.actions;

// // ✅ Export reducer
// export default authSlice.reducer;


// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// // ✅ Async thunk: Register User
// export const registerUser = createAsyncThunk('auth/registerUser', async (userData, { rejectWithValue }) => {
//   try {
//     const response = await axios.post(`${import.meta.env.VITE_APP_BASE_API}/auth/register`, userData);
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data?.message || 'Something went wrong');
//   }
// });

// // ✅ Async thunk: Login User
// export const loginUser = createAsyncThunk('auth/loginUser', async (credentials, { rejectWithValue }) => {
//   try {
//     const response = await axios.post(`${import.meta.env.VITE_APP_BASE_API}/auth/login`, credentials, { withCredentials: true });
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data?.message || 'Something went wrong');
//   }
// });

// // ✅ Async thunk: Logout User
// export const logoutUser = createAsyncThunk('auth/logoutUser', async (_, { rejectWithValue }) => {
//   try {
//     const response = await axios.post(
//       `${import.meta.env.VITE_APP_BASE_API}/auth/logout`,
//       {},
//       {
//         withCredentials: true, // clears cookie from backend
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`
//         }
//       }
//     );
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data?.message || 'Logout failed');
//   }
// });

// // ✅ Initial State
// const initialState = {
//   token: localStorage.getItem('token') || null,
//   user: null,
//   loading: false,
//   error: null,
//   success: false
// };

// // ✅ Create Slice
// const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     // existing logout action (kept)
//     logout: (state) => {
//       state.token = null;
//       state.user = null;
//       localStorage.removeItem('token');
//     },

//     // existing clearAuthState (kept)
//     clearAuthState: (state) => {
//       state.user = null;
//       state.token = null;
//       state.loading = false;
//       state.error = null;
//       state.success = false;
//       localStorage.removeItem('token');
//     },

//     // ⭐ ADDED: setUser - update user object in state
//     setUser: (state, action) => {
//       state.user = action.payload;
//     },

//     // ⭐ ADDED: setToken - update token in state and localStorage
//     setToken: (state, action) => {
//       state.token = action.payload;
//       if (action.payload) {
//         localStorage.setItem('token', action.payload);
//       } else {
//         localStorage.removeItem('token');
//       }
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // ✅ Register
//       .addCase(registerUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//         state.success = false;
//       })
//       .addCase(registerUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//         state.success = true;
//       })
//       .addCase(registerUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//         state.success = false;
//       })

//       // ✅ Login
//       .addCase(loginUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.loading = false;

//         // Support multiple possible API shapes:
//         // - { success: true, data: { token, user } }
//         // - { data: { token, user } }
//         // - { token, user }
//         // - { success: true, token, user }
//         const payload = action.payload || {};

//         // try several common shapes to extract token
//         const token = payload?.data?.token || payload?.token || (payload?.data && typeof payload?.data === 'string' ? payload.data : null);

//         // try to extract user object from different shapes
//         const user = payload?.data?.user || payload?.user || payload?.data || (payload?.user === null ? null : undefined);

//         if (payload?.success === false) {
//           // API returned explicit failure with message
//           state.error = payload?.message || 'Login failed';
//         } else if (token) {
//           state.token = token;
//           localStorage.setItem('token', token);
//           // If user present, set it
//           if (user && typeof user === 'object') {
//             state.user = user;
//           }
//         } else {
//           // no token found — treat as error if message present
//           if (payload?.message) {
//             state.error = payload.message;
//           } else {
//             // leave state as-is (no token), but ensure loading false
//             state.error = state.error || null;
//           }
//         }
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // ✅ Logout
//       .addCase(logoutUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(logoutUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.token = null;
//         state.user = null;
//         state.success = true;
//         localStorage.removeItem('token');
//       })
//       .addCase(logoutUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   }
// });

// // ✅ Export actions (preserve existing ones, add new)
// export const { logout, clearAuthState, setUser, setToken } = authSlice.actions;

// // ✅ Export reducer
// export default authSlice.reducer;


// src/store/Auth/authSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Async thunk: Register User
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}/auth/register`,
        userData
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Something went wrong');
    }
  }
);

// Async thunk: Login User
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}/auth/login`,
        credentials,
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Something went wrong');
    }
  }
);

// Async thunk: Logout User
export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}/auth/logout`,
        {},
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Logout failed');
    }
  }
);

// Initial State
const initialState = {
  token: localStorage.getItem('token') || null,
  user: (() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
      return null;
    }
  })(),
  loading: false,
  error: null,
  success: false
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // existing logout (kept)
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
    // existing clearAuthState (kept)
    clearAuthState: (state) => {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;
      state.success = false;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },

    // ADDED: update user object (used after privacy PATCH)
    setUser: (state, action) => {
      state.user = action.payload;
      try {
        localStorage.setItem('user', JSON.stringify(action.payload));
      } catch {}
    },

    // ADDED: set token (if you need to set manually)
    setToken: (state, action) => {
      state.token = action.payload;
      if (action.payload) {
        localStorage.setItem('token', action.payload);
      } else {
        localStorage.removeItem('token');
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.success = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload || {};

        // Try common response shapes:
        // 1) { success: true, data: { token, user } }
        // 2) { data: { token, user } }
        // 3) { token, user }
        // 4) { success: true, token, user }
        let token = null;
        let user = null;

        if (payload.data && typeof payload.data === 'object') {
          token = payload.data.token || payload.data.accessToken || token;
          user = payload.data.user || payload.data;
        }

        token = token || payload.token || payload.accessToken || null;
        user = user || payload.user || (payload.success && payload.data && payload.data.user) || null;

        if (payload?.success === false && !token) {
          state.error = payload?.message || 'Login failed';
        } else if (token) {
          state.token = token;
          try {
            localStorage.setItem('token', token);
          } catch {}
          if (user && typeof user === 'object') {
            state.user = user;
            try {
              localStorage.setItem('user', JSON.stringify(user));
            } catch {}
          }
        } else {
          // no token returned but maybe server included user (unlikely)
          if (user) {
            state.user = user;
            try {
              localStorage.setItem('user', JSON.stringify(user));
            } catch {}
          }
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Logout
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false;
        state.token = null;
        state.user = null;
        state.success = true;
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

// Export actions
export const { logout, clearAuthState, setUser, setToken } = authSlice.actions;

// Export reducer
export default authSlice.reducer;

