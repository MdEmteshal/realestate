// redux/authSlice.js
// The global auth state lives here: who is logged in, loading, error.
// createAsyncThunk handles the signup/login API calls.

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/axios";

// On app load, pick up the user from localStorage (so refresh doesn't log out)
const userFromStorage = localStorage.getItem("user")
  ? JSON.parse(localStorage.getItem("user"))
  : null;

// ---- Async actions (API calls) ----

// Signup
export const signup = createAsyncThunk(
  "auth/signup",
  async (formData, thunkAPI) => {
    try {
      const { data } = await API.post("/auth/signup", formData);
      localStorage.setItem("user", JSON.stringify(data));
      return data;
    } catch (err) {
      // Send back the backend's error message
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Signup failed"
      );
    }
  }
);

// Login
export const login = createAsyncThunk(
  "auth/login",
  async (formData, thunkAPI) => {
    try {
      const { data } = await API.post("/auth/login", formData);
      localStorage.setItem("user", JSON.stringify(data));
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Login failed"
      );
    }
  }
);

// ---- Slice ----

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: userFromStorage, // { _id, name, email, role, phone, token }
    loading: false,
    error: null,
  },
  reducers: {
    // Logout: clear both state and localStorage
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("user");
    },
    // Clear the error (e.g. when filling the form again)
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Signup
      .addCase(signup.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(signup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
