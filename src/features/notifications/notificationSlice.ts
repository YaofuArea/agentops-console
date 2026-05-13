import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Notification } from '../../types';

interface NotificationState {
  items: Notification[];
}

const initialState: NotificationState = {
  items: [
    { id: 'n1', type: 'success', title: 'Deployment approved', message: 'Customer Support Agent v5 is live in production', timestamp: new Date(Date.now() - 3600000).toISOString(), read: false },
    { id: 'n2', type: 'warning', title: 'Eval regression detected', message: 'Pass rate dropped 4.2% on Code Review Assistant', timestamp: new Date(Date.now() - 7200000).toISOString(), read: false },
    { id: 'n3', type: 'info', title: 'Approval pending', message: 'Code Review Assistant v2 needs your review', timestamp: new Date(Date.now() - 1800000).toISOString(), read: true },
  ],
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification(state, action: PayloadAction<Omit<Notification, 'id' | 'timestamp' | 'read'>>) {
      state.items.unshift({ ...action.payload, id: `n_${Date.now()}`, timestamp: new Date().toISOString(), read: false });
    },
    markRead(state, action: PayloadAction<string>) {
      const n = state.items.find((i) => i.id === action.payload);
      if (n) n.read = true;
    },
    markAllRead(state) { state.items.forEach((i) => { i.read = true; }); },
  },
});

export const { addNotification, markRead, markAllRead } = notificationSlice.actions;
export default notificationSlice.reducer;
