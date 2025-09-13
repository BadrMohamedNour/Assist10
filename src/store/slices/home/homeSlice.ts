import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"
import axiosInstance from "@/lib/axios"

const initialState = {
  loading: false,
  storiesLoading: false,
  matches: [],
  stories: [],
}

export const getStories = createAsyncThunk("news/getStories", async (_, { rejectWithValue }) => {
  try {
    const data = await axiosInstance.get("/stories/list")
    return data.data
  } catch (error: any) {
    return rejectWithValue(error.response)
  }
})

export const getMatches = createAsyncThunk(
  "news/getMatches",
  async (payload: { date: string; locale: string }, { rejectWithValue }) => {
    try {
      const { date, locale } = payload
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
      const data = await axios.get(`/api/getMatches`, { params: { date, locale, timezone } })

      return data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const getLives = createAsyncThunk("news/getLives", async (payload: { locale: string }, { rejectWithValue }) => {
  try {
    const { locale } = payload
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
    const data = await axios.get(`/api/getLives`, { params: { locale, timezone } })
    return data.data
  } catch (error: any) {
    return rejectWithValue(error.response)
  }
})

export const homeSlice = createSlice({
  name: "home",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getMatches.pending, (state) => {
        state.loading = true
        state.matches = []
      })
      .addCase(getMatches.fulfilled, (state, action) => {
        state.loading = false
        state.matches = action.payload
      })
      .addCase(getMatches.rejected, (state) => {
        state.loading = false
        state.matches = []
      })
      .addCase(getLives.pending, (state) => {
        state.loading = true
        state.matches = []
      })
      .addCase(getLives.fulfilled, (state, action) => {
        state.loading = false
        state.matches = action.payload
      })
      .addCase(getLives.rejected, (state) => {
        state.loading = false
        state.matches = []
      })
      .addCase(getStories.pending, (state) => {
        state.storiesLoading = true
        state.stories = []
      })
      .addCase(getStories.fulfilled, (state, action) => {
        state.storiesLoading = false
        state.stories = action.payload.data
      })
      .addCase(getStories.rejected, (state) => {
        state.storiesLoading = false
        state.stories = []
      })
  },
})

export default homeSlice.reducer
