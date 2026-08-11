// redux/propertySlice.js
// The property list state. "list" for the buyer and "mine" for the broker.
// All API calls are in thunks here so the components stay clean.

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/axios";

// All available properties (buyer)
export const fetchProperties = createAsyncThunk(
  "property/fetchAll",
  async (_, thunkAPI) => {
    try {
      const { data } = await API.get("/properties");
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Could not load properties");
    }
  }
);

// My (the broker's) properties
export const fetchMyProperties = createAsyncThunk(
  "property/fetchMine",
  async (_, thunkAPI) => {
    try {
      const { data } = await API.get("/properties/mine/list");
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Could not load your properties");
    }
  }
);

// The buyer's assigned deals (properties sold to them)
export const fetchAssigned = createAsyncThunk(
  "property/fetchAssigned",
  async (_, thunkAPI) => {
    try {
      const { data } = await API.get("/properties/assigned/list");
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Could not load your deals");
    }
  }
);

// Add a new property
export const addProperty = createAsyncThunk(
  "property/add",
  async (formData, thunkAPI) => {
    try {
      const { data } = await API.post("/properties", formData);
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Could not add property"
      );
    }
  }
);

// SOLD toggle (lock/unlock the deal)
// When locking we send buyerId (the buyer the deal was closed with).
// When unlocking there is no buyerId.
export const toggleSold = createAsyncThunk(
  "property/toggleSold",
  async ({ id, buyerId }, thunkAPI) => {
    try {
      const { data } = await API.patch(`/properties/${id}/sold`, { buyerId });
      return data.property;
    } catch (err) {
      return thunkAPI.rejectWithValue("Could not update property");
    }
  }
);

// Delete a property
export const deleteProperty = createAsyncThunk(
  "property/delete",
  async (id, thunkAPI) => {
    try {
      await API.delete(`/properties/${id}`);
      return id; // return the id so we can remove it from the list
    } catch (err) {
      return thunkAPI.rejectWithValue("Could not delete property");
    }
  }
);

const propertySlice = createSlice({
  name: "property",
  initialState: {
    list: [], // properties shown to the buyer
    mine: [], // the broker's own properties
    assigned: [], // the buyer's own deals (sold to them)
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchProperties.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProperties.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchProperties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch mine
      .addCase(fetchMyProperties.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMyProperties.fulfilled, (state, action) => {
        state.loading = false;
        state.mine = action.payload;
      })
      .addCase(fetchMyProperties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch assigned (buyer deals)
      .addCase(fetchAssigned.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAssigned.fulfilled, (state, action) => {
        state.loading = false;
        state.assigned = action.payload;
      })
      .addCase(fetchAssigned.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add
      .addCase(addProperty.fulfilled, (state, action) => {
        state.mine.unshift(action.payload); // to the top of the list
      })
      // Toggle sold -> update that item in the mine list
      .addCase(toggleSold.fulfilled, (state, action) => {
        const idx = state.mine.findIndex((p) => p._id === action.payload._id);
        if (idx !== -1) state.mine[idx] = action.payload;
      })
      // Delete -> remove from the mine list
      .addCase(deleteProperty.fulfilled, (state, action) => {
        state.mine = state.mine.filter((p) => p._id !== action.payload);
      });
  },
});

export default propertySlice.reducer;
