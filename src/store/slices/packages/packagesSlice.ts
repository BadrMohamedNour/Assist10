import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "@/lib/axios"

const initialState = {
  loading: false,
  packages: [],
}

export const getPackages = createAsyncThunk("coupons/getPackages", async (_, { rejectWithValue }) => {
  try {
    const data = await axios.get("/packages/list")
    return data.data
  } catch (error: any) {
    return rejectWithValue(error.response)
  }
})

export const packagesSlice = createSlice({
  name: "packages",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getPackages.pending, (state) => {
        state.loading = true
        state.packages = []
      })
      .addCase(getPackages.fulfilled, (state, action) => {
        state.loading = false
        state.packages = action.payload.data
      })
      .addCase(getPackages.rejected, (state) => {
        state.loading = false
        state.packages = []
      })
  },
})

export default packagesSlice.reducer
