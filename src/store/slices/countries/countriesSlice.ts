import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "@/lib/axios"

const initialState = {
  loading: false,
  countries: [],
}

export const getCountries = createAsyncThunk("coupons/getCountries", async (_, { rejectWithValue }) => {
  try {
    const data = await axios.get("/countries/all")
    return data.data
  } catch (error: any) {
    return rejectWithValue(error.response)
  }
})

export const countriesSlice = createSlice({
  name: "countries",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCountries.pending, (state) => {
        state.loading = true
        state.countries = []
      })
      .addCase(getCountries.fulfilled, (state, action) => {
        state.loading = false
        state.countries = action.payload.data
      })
      .addCase(getCountries.rejected, (state) => {
        state.loading = false
        state.countries = []
      })
  },
})

export default countriesSlice.reducer
