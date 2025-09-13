import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "@/lib/axios"

const initialState = {
  loading: false,
}

export const toggleFavoriteThunk = createAsyncThunk(
  "coupon/toggleFavoriteThunk",
  async (payload: { type: string; id: string | number }, { rejectWithValue }) => {
    try {
      const data = await axios.get(`/coupon/favourite/${payload.type}/${payload.id}`)
      return data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const generateUrlThunk = createAsyncThunk(
  "coupon/generateUrlThunk",
  async (payload: { id: string; email: string }, { rejectWithValue }) => {
    try {
      const data = await axios.get(`/coupon/generate/url/${payload.id}`, { params: { email: payload.email } })
      return data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const purchaseCouponThunk = createAsyncThunk(
  "coupon/purchaseCouponThunk",
  async (payload: { url: string; email: string }, { rejectWithValue }) => {
    try {
      const data = await axios.get(`/coupon/purchase/${payload.url}`, { params: { email: payload.email } })
      return data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const rePurchaseCouponThunk = createAsyncThunk(
  "coupon/rePurchaseCouponThunk",
  async (payload: { url: string; email: string }, { rejectWithValue }) => {
    try {
      const data = await axios.get(`/coupon/re-purchase/${payload.url}`, { params: { email: payload.email } })
      return data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const couponSlice = createSlice({
  name: "coupon",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(toggleFavoriteThunk.pending, () => {})
      .addCase(toggleFavoriteThunk.fulfilled, () => {})
      .addCase(toggleFavoriteThunk.rejected, () => {})
      .addCase(generateUrlThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(generateUrlThunk.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(generateUrlThunk.rejected, (state) => {
        state.loading = false
      })
      .addCase(purchaseCouponThunk.pending, () => {})
      .addCase(purchaseCouponThunk.fulfilled, () => {})
      .addCase(purchaseCouponThunk.rejected, () => {})
      .addCase(rePurchaseCouponThunk.pending, () => {})
      .addCase(rePurchaseCouponThunk.fulfilled, () => {})
      .addCase(rePurchaseCouponThunk.rejected, () => {})
  },
})

export default couponSlice.reducer
