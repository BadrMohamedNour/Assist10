import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "@/lib/axios"

const initialState = {
  loading: false,
  banners: [],
}

export const getBanners = createAsyncThunk("banners/getBanners", async (_, { rejectWithValue }) => {
  try {
    const data = await axios.get("/banners/list?type=banner")
    return data.data
  } catch (error: any) {
    return rejectWithValue(error.response)
  }
})

export const bannersSlice = createSlice({
  name: "banners",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getBanners.pending, (state) => {
        state.loading = true
        state.banners = []
      })
      .addCase(getBanners.fulfilled, (state, action) => {
        state.loading = false
        state.banners = action.payload.data.banner
      })
      .addCase(getBanners.rejected, (state) => {
        state.loading = false
        state.banners = []
      })
  },
})

export default bannersSlice.reducer
