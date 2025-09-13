import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "@/lib/axios"

const initialState = {
  loading: false,
  socialLinks: {},
}

export const getSocial = createAsyncThunk("social/getSocial", async (_, { rejectWithValue }) => {
  try {
    const data = await axios.get("/social_links")
    return data.data
  } catch (error: any) {
    return rejectWithValue(error.response)
  }
})

export const socialSlice = createSlice({
  name: "social",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getSocial.pending, (state) => {
        state.loading = true
        state.socialLinks = {}
      })
      .addCase(getSocial.fulfilled, (state, action) => {
        state.loading = false
        state.socialLinks = action.payload.data
      })
      .addCase(getSocial.rejected, (state) => {
        state.loading = false
        state.socialLinks = {}
      })
  },
})

export default socialSlice.reducer
