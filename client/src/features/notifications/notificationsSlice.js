import { createSlice } from '@reduxjs/toolkit';

const notificationsSlice = createSlice({
    name: 'notifications',
    initialState: {
        items: [],      // { id, type, text, from, postId, timestamp, read }
        unreadCount: 0
    },
    reducers: {
        addNotification: (state, action) => {
            state.items.unshift(action.payload);
            state.unreadCount += 1;
        },
        markAllRead: (state) => {
            state.items = state.items.map(n => ({ ...n, read: true }));
            state.unreadCount = 0;
        },
        clearNotifications: (state) => {
            state.items = [];
            state.unreadCount = 0;
        }
    }
});

export const { addNotification, markAllRead, clearNotifications } = notificationsSlice.actions;
export default notificationsSlice.reducer;
