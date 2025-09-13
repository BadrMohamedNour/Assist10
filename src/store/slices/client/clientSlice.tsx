import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "@/lib/axios"

const initialState = {
  loading: false,
  coupon: {},
}

export const getCouponThunk = createAsyncThunk(
  "client/getCouponThunk",
  async (payload: { url: string }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/coupon/details/${payload.url}`)
      return response.data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const scanCouponThunk = createAsyncThunk(
  "client/scanCouponThunk",
  async (payload: { id: string; email: string }, { rejectWithValue }) => {
    try {
      const data = await axios.get(`/coupon/scan/${payload.id}?email=${payload.email}`)
      return data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const clientSlice = createSlice({
  name: "client",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCouponThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(getCouponThunk.fulfilled, (state, action) => {
        state.loading = false
        state.coupon = action.payload
      })
      .addCase(getCouponThunk.rejected, (state) => {
        state.loading = false
        state.coupon = {}
      })
      .addCase(scanCouponThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(scanCouponThunk.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(scanCouponThunk.rejected, (state) => {
        state.loading = false
      })
  },
})

export default clientSlice.reducer
