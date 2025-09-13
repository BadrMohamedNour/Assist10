import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "@/lib/axios"

const initialState = {
  loading: true,
  categories: [],
}

export const getCategories = createAsyncThunk(
  "categories/getCategories",
  async (params: { type: string }, { rejectWithValue }) => {
    try {
      const response = await axios.get("/categories/all", { params: params })
      return response.data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCategories.pending, (state) => {
        state.loading = true
      })
      .addCase(getCategories.fulfilled, (state, action) => {
        state.loading = false
        state.categories = action.payload
      })
      .addCase(getCategories.rejected, (state) => {
        state.loading = false
      })
  },
})

export default categoriesSlice.reducer
