import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isCollapse: false,
};

const generalSlice = createSlice({
  name: 'general',
  initialState,
  reducers: {
    setIsCollapse: (state, action) => {
      state.isCollapse = action.payload;
    },
    toggleCollapse: (state) => {
      state.isCollapse = !state.isCollapse;
    },
  },
});

export const { setIsCollapse, toggleCollapse } = generalSlice.actions;
export default generalSlice.reducer;
