import { configureStore } from '@reduxjs/toolkit';
import generalReducer from './slices/generalSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    general: generalReducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
