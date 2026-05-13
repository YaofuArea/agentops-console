import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { User, Role } from '../../types';
import { MOCK_USER } from '../../services/mockData';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: MOCK_USER,
  token: 'mock_token_abc123',
  isAuthenticated: true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User>) { state.user = action.payload; state.isAuthenticated = true; },
    setRole(state, action: PayloadAction<Role>) { if (state.user) state.user.role = action.payload; },
    logout(state) { state.user = null; state.token = null; state.isAuthenticated = false; },
  },
});

export const { setUser, setRole, logout } = authSlice.actions;
export default authSlice.reducer;
