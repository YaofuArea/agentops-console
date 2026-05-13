import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AgentRun } from '../../types';
import { MOCK_RUNS } from '../../services/mockData';

interface ExecutionState {
  runs: AgentRun[];
  activeRunId: string | null;
  liveEvents: { runId: string; message: string; ts: string }[];
}

const initialState: ExecutionState = {
  runs: MOCK_RUNS,
  activeRunId: null,
  liveEvents: [],
};

const executionSlice = createSlice({
  name: 'execution',
  initialState,
  reducers: {
    upsertRun(state, action: PayloadAction<AgentRun>) {
      const idx = state.runs.findIndex((r) => r.id === action.payload.id);
      if (idx >= 0) state.runs[idx] = action.payload;
      else state.runs.unshift(action.payload);
    },
    setActiveRun(state, action: PayloadAction<string | null>) { state.activeRunId = action.payload; },
    addLiveEvent(state, action: PayloadAction<{ runId: string; message: string }>) {
      state.liveEvents.push({ ...action.payload, ts: new Date().toISOString() });
      if (state.liveEvents.length > 200) state.liveEvents.shift();
    },
    updateRunStatus(state, action: PayloadAction<{ runId: string; status: AgentRun['status'] }>) {
      const run = state.runs.find((r) => r.id === action.payload.runId);
      if (run) { run.status = action.payload.status; run.endedAt = new Date().toISOString(); }
    },
  },
});

export const { upsertRun, setActiveRun, addLiveEvent, updateRunStatus } = executionSlice.actions;
export default executionSlice.reducer;
