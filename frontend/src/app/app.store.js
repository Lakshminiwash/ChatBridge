import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/states/auth.slice.js";

// Pure app ka Redux store
const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store;
