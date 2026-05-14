import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";

// createStore
export const store = configureStore({
    reducer: {
        // Add your reducers here
        auth: authReducer,
    },
});

// Export RootState
export type RootState = ReturnType<typeof store.getState>;

// Export AppDispatch
export type AppDispatch = typeof store.dispatch;