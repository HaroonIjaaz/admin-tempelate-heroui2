import { createSlice } from '@reduxjs/toolkit';
import Cookies from 'js-cookie';

const initialState = {
  user: null,
  token: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      Cookies.remove('userData-kostkord-admin');

      Cookies.remove('token-kostkord-admin');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
