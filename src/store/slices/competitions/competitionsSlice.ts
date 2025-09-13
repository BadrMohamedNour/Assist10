import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "@/lib/axios"

const initialState = {
  loading: false,
  matchCompetition: [],
  tournamentCompetition: [],
}

export const getMatchCompetition = createAsyncThunk(
  "competitions/getMatchCompetition",
  async (_, { rejectWithValue }) => {
    try {
      const data = await axios.get("/match/competition/list")
      return data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const getTournamentCompetition = createAsyncThunk(
  "competitions/getTournamentCompetition",
  async (_, { rejectWithValue }) => {
    try {
      const data = await axios.get("/tournament/competition/list")
      return data.data
    } catch (error: any) {
      return rejectWithValue(error.response)
    }
  }
)

export const competitionsSlice = createSlice({
  name: "competitions",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getMatchCompetition.pending, (state) => {
        state.loading = true
        state.matchCompetition = []
      })
      .addCase(getMatchCompetition.fulfilled, (state, action) => {
        state.loading = false
        state.matchCompetition = action.payload.data
      })
      .addCase(getMatchCompetition.rejected, (state) => {
        state.loading = false
        state.matchCompetition = []
      })
      .addCase(getTournamentCompetition.pending, (state) => {
        state.loading = true
        state.tournamentCompetition = []
      })
      .addCase(getTournamentCompetition.fulfilled, (state, action) => {
        state.loading = false
        state.tournamentCompetition = action.payload.data
      })
      .addCase(getTournamentCompetition.rejected, (state) => {
        state.loading = false
        state.tournamentCompetition = []
      })
  },
})

export default competitionsSlice.reducer
