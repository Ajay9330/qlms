import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../appstore/slices/counterSlice'
import uiSlice from '../appstore/slices/uiSlice';
import authSlice from '../appstore/slices/authSlice';
import popupSlice from '../appstore/slices/popupSlice'
export default configureStore({
  reducer: {
    counter:counterReducer,
    ui:uiSlice,
    auth:authSlice,
    popup:popupSlice
  }
})