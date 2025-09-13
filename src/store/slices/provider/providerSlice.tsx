import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "@/lib/axios"

const initialState = {
  loading: false,
  isAuth: false,
  type: "service",
  coupons: [],
  id: null,
  formData: null,
  coupon: {},
}

export const verifyEmailThunk = createAsyncThunk(
  "provider/verifyEmail",
  async (payload: { email: string }, { rejectWithValue }) => {
    try {
      const data = await axios.post("/email/vertify", payload)
      return data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const resendOtpThunk = createAsyncThunk(
  "provider/resendOtp",
  async (payload: { email: string }, { rejectWithValue }) => {
    try {
      const data = await axios.post("/otp_code/resend", payload)
      return data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const verifyOtpThunk = createAsyncThunk(
  "provider/verifyOtp",
  async (payload: { email: string; code: string }, { rejectWithValue }) => {
    try {
      const data = await axios.post("/otp_code/vertify", payload)
      return data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const addProviderThunk = createAsyncThunk(
  "provider/addProviderThunk",
  async (payload: FormData, { rejectWithValue }) => {
    try {
      const data = await axios.post("/provider/add", payload)
      return data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const addCouponThunk = createAsyncThunk(
  "provider/addCouponThunk",
  async (payload: FormData, { rejectWithValue }) => {
    try {
      const data = await axios.post("/coupon/add", payload)
      return data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const getCouponsThunk = createAsyncThunk(
  "provider/getCouponsThunk",
  async (params: { email: string }, { rejectWithValue }) => {
    try {
      const response = await axios.get("/coupons/provider/list", { params: params })
      return response.data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const getCouponThunk = createAsyncThunk(
  "provider/getCouponThunk",
  async (params: { id: string; email: string }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/coupon/view/${params.id}?email=${params.email}`)
      return response.data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const removeCouponThunk = createAsyncThunk(
  "provider/removeCouponThunk",
  async (paylod: { id: string; email: string }, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`/coupon/${paylod.id}`, {
        data: { eamil: paylod.email },
      })
      return response.data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const suspenseCouponThunk = createAsyncThunk(
  "provider/suspenseCouponThunk",
  async (paylod: { id: number; email: string }, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`/coupon/suspense/${paylod.id}`, {
        data: { eamil: paylod.email },
      })
      return response.data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const resumeCouponThunk = createAsyncThunk(
  "provider/resumeCouponThunk",
  async (paylod: { id: string; email: string }, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`/coupon/resume/${paylod.id}`, {
        data: { eamil: paylod.email },
      })
      return response.data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const providerSlice = createSlice({
  name: "provider",
  initialState,
  reducers: {
    setAuth: (state) => {
      state.isAuth = true
    },
    setType: (state, action) => {
      state.type = action.payload
    },
    setId: (state, action) => {
      state.id = action.payload
    },
    setAdvForm: (state, action) => {
      state.formData = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(verifyEmailThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(verifyEmailThunk.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(verifyEmailThunk.rejected, (state) => {
        state.loading = false
      })
      .addCase(resendOtpThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(resendOtpThunk.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(resendOtpThunk.rejected, (state) => {
        state.loading = false
      })
      .addCase(verifyOtpThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(verifyOtpThunk.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(verifyOtpThunk.rejected, (state) => {
        state.loading = false
      })
      .addCase(addProviderThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(addProviderThunk.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(addProviderThunk.rejected, (state) => {
        state.loading = false
      })
      .addCase(addCouponThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(addCouponThunk.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(addCouponThunk.rejected, (state) => {
        state.loading = false
      })
      .addCase(getCouponsThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(getCouponsThunk.fulfilled, (state, action) => {
        state.loading = false
        state.coupons = action.payload
      })
      .addCase(getCouponsThunk.rejected, (state) => {
        state.loading = false
      })
      .addCase(getCouponThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(getCouponThunk.fulfilled, (state, action) => {
        state.loading = false
        state.coupon = action.payload
      })
      .addCase(getCouponThunk.rejected, (state) => {
        state.loading = false
      })
      .addCase(removeCouponThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(removeCouponThunk.fulfilled, (state, action) => {
        state.loading = false
      })
      .addCase(removeCouponThunk.rejected, (state) => {
        state.loading = false
      })
      .addCase(suspenseCouponThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(suspenseCouponThunk.fulfilled, (state, action) => {
        state.loading = false
      })
      .addCase(suspenseCouponThunk.rejected, (state) => {
        state.loading = false
      })
      .addCase(resumeCouponThunk.pending, (state) => {
        state.loading = true
      })
      .addCase(resumeCouponThunk.fulfilled, (state, action) => {
        state.loading = false
      })
      .addCase(resumeCouponThunk.rejected, (state) => {
        state.loading = false
      })
  },
})

export const { setAuth, setType, setId, setAdvForm } = providerSlice.actions

export default providerSlice.reducer
