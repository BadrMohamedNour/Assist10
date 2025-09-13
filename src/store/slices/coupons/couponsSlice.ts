import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "@/lib/axios"
import Cookies from "js-cookie"

const initialState = {
  loading: false,
  coupons: [],
  myCoupons: [],
  filterForm: {
    keyword: "",
    category: "",
    discount_from: 0,
    discount_to: 100,
    country: "",
    country_text: Cookies.get("country"),
  },
}

export const getCoupons = createAsyncThunk("coupons/getCoupons", async (_, { rejectWithValue, getState }) => {
  try {
    const { filterForm } = (getState() as { coupons: typeof initialState }).coupons

    const data = await axios.get("/web/coupons/list", { params: filterForm })
    return data.data
  } catch (error: any) {
    return rejectWithValue(error.response)
  }
})

export const getMyCoupons = createAsyncThunk("coupons/getMyCoupons", async (_, { rejectWithValue }) => {
  try {
    const data = await axios.get("/coupons/my_coupons")
    return data.data
  } catch (error: any) {
    return rejectWithValue(error.response)
  }
})

export const getMyFavorites = createAsyncThunk("coupons/getMyFavorites", async (_, { rejectWithValue }) => {
  try {
    const data = await axios.get("/coupons/my_favourite")
    return data.data
  } catch (error: any) {
    return rejectWithValue(error.response)
  }
})

export const couponsSlice = createSlice({
  name: "coupons",
  initialState,
  reducers: {
    setFilterForm: (state, action) => {
      state.filterForm = {
        ...state.filterForm,
        ...action.payload,
        country_text: action.payload.country ? "" : Cookies.get("country"),
      }
    },
    reset: (state) => {
      state.filterForm = {
        keyword: "",
        category: "",
        discount_from: 0,
        discount_to: 100,
        country: "",
        country_text: Cookies.get("country"),
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCoupons.pending, (state) => {
        state.loading = true
        state.coupons = []
      })
      .addCase(getCoupons.fulfilled, (state, action) => {
        state.loading = false
        state.coupons = action.payload.data
      })
      .addCase(getCoupons.rejected, (state) => {
        state.loading = false
        state.coupons = []
      })
      .addCase(getMyCoupons.pending, (state) => {
        state.loading = true
        state.myCoupons = []
      })
      .addCase(getMyCoupons.fulfilled, (state, action) => {
        state.loading = false
        state.myCoupons = action.payload.data
      })
      .addCase(getMyCoupons.rejected, (state) => {
        state.loading = false
        state.myCoupons = []
      })
      .addCase(getMyFavorites.pending, (state) => {
        state.loading = true
        state.myCoupons = []
      })
      .addCase(getMyFavorites.fulfilled, (state, action) => {
        state.loading = false
        state.myCoupons = action.payload.data
      })
      .addCase(getMyFavorites.rejected, (state) => {
        state.loading = false
        state.myCoupons = []
      })
  },
})

export const { setFilterForm, reset } = couponsSlice.actions

export default couponsSlice.reducer
