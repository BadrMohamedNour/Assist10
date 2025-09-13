import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "@/lib/axios"

const initialState = {
  loading: false,
  subscriptions: [],
}

export const getMySubscriptionsThunk = createAsyncThunk(
  "subscriptions/getMySubscriptions",
  async (_, { rejectWithValue }) => {
    try {
      const data = await axios.get("/packages/my_subscription")
      return data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const addSubscriptionsThunk = createAsyncThunk(
  "subscriptions/addSubscriptionsThunk",
  async (
    payload: { payment_method: string; package_id: number; fees: number; duration: string },
    { rejectWithValue }
  ) => {
    try {
      const data = await axios.post("/packages/subscription", payload)
      return data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const subscriptionsSlice = createSlice({
  name: "subscriptions",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getMySubscriptionsThunk.pending, (state) => {
        state.subscriptions = []
      })
      .addCase(getMySubscriptionsThunk.fulfilled, (state, action) => {
        state.subscriptions = action.payload.data
      })
      .addCase(getMySubscriptionsThunk.rejected, (state) => {
        state.subscriptions = []
      })
      .addCase(addSubscriptionsThunk.pending, (state) => {
        state.loading = true
        // state.subscriptions = []
      })
      .addCase(addSubscriptionsThunk.fulfilled, (state, action) => {
        state.loading = false
        // state.subscriptions = action.payload.data
      })
      .addCase(addSubscriptionsThunk.rejected, (state) => {
        state.loading = false
        // state.subscriptions = []
      })
  },
})

export default subscriptionsSlice.reducer
