import { createSlice } from '@reduxjs/toolkit';

const getInitialTheme = () => {
  if (typeof window !== 'undefined') {
    const savedTheme = localStorage.getItem('isDark');
    return savedTheme === 'true';
  }
  localStorage.setItem('isDark','false');
  return false;
};

const initialState = {
  isDark: getInitialTheme(),
  isSidebarOpen: false,
  isLoading: false
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.isDark = !state.isDark;
      localStorage.setItem('isDark',state.isDark);
    },
    setTheme: (state, action) => {
      state.isDark = action.payload;
      localStorage.setItem('isDark',state.isDark);
    },
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    toggleLoading: (state, action) => {
      state.isLoading = action.payload;
    }
  },
});

export const { toggleTheme, setTheme, toggleSidebar, toggleLoading } = uiSlice.actions;

export default uiSlice.reducer;

export const selectIsDark = (state) => state.ui.isDark;
export const selectIsSidebarOpen = (state) => state.ui.isSidebarOpen;
export const selectIsLoading = (state) => state.ui.isLoading;