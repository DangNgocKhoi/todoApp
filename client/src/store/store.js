import { configureStore } from "@reduxjs/toolkit";
import reducer from "../store/createSlice/createReducer";

export const store = configureStore({
  reducer: {
    reducer: reducer,
  },
});
