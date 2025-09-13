import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "@/lib/axios"

const initialState = {
  loading: false,
  storiesLoading: false,
  leagues: [],
  teams: [],
  players: [],
  countries: [],
  news: [],
  stories: [],
}

export const getFilter = createAsyncThunk("filter/getFilter", async (_, { rejectWithValue }) => {
  try {
    const [leaguesRes, teamsRes, playersRes, countriesRes] = await Promise.all([
      axios.get(`/api3/leagues/list`),
      axios.get(`/api3/teams/list`),
      axios.get(`/api3/players/list`),
      axios.get(`/countries/all`),
    ])

    return {
      leagues: leaguesRes.data.data,
      teams: teamsRes.data.data,
      players: playersRes.data.data,
      countries: countriesRes.data.data,
    }
  } catch (error: any) {
    return rejectWithValue(error.response)
  }
})

export const getNews = createAsyncThunk("news/getNews", async (payload: string, { rejectWithValue }) => {
  try {
    const data = await axios.get("/web/news/home", { params: { keyword: payload } })
    return data.data
  } catch (error: any) {
    return rejectWithValue(error.response)
  }
})

export const getStories = createAsyncThunk("news/getStories", async (_, { rejectWithValue }) => {
  try {
    const data = await axios.get("/news/stories/list")
    return data.data
  } catch (error: any) {
    return rejectWithValue(error.response)
  }
})

export const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {
    reset: (state) => {
      state.news = []
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getFilter.pending, (state) => {
        state.loading = true
        state.leagues = []
        state.teams = []
        state.players = []
      })
      .addCase(getFilter.fulfilled, (state, action) => {
        state.loading = false
        state.leagues = action.payload.leagues
        state.teams = action.payload.teams
        state.players = action.payload.players
        state.countries = action.payload.countries
      })
      .addCase(getFilter.rejected, (state) => {
        state.loading = false
        state.leagues = []
        state.teams = []
        state.players = []
      })
      .addCase(getNews.pending, (state) => {
        state.loading = true
        state.news = []
      })
      .addCase(getNews.fulfilled, (state, action) => {
        state.loading = false
        state.news = action.payload.data
      })
      .addCase(getNews.rejected, (state) => {
        state.loading = false
        state.news = []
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

export const { reset } = newsSlice.actions

export default newsSlice.reducer
