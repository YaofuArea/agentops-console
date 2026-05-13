import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  sidebarCollapsed: boolean;
  activeEnvironment: 'draft' | 'staging' | 'production';
  theme: 'dark' | 'light';
}

const initialState: UIState = {
  sidebarCollapsed: false,
  activeEnvironment: 'production',
  theme: 'dark',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) { state.sidebarCollapsed = !state.sidebarCollapsed; },
    setEnvironment(state, action: PayloadAction<UIState['activeEnvironment']>) { state.activeEnvironment = action.payload; },
    setTheme(state, action: PayloadAction<UIState['theme']>) { state.theme = action.payload; },
  },
});

export const { toggleSidebar, setEnvironment, setTheme } = uiSlice.actions;
export default uiSlice.reducer;
