import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../appstore/slices/counterSlice'
export default configureStore({
  reducer: {
    counter:counterReducer
  }
})