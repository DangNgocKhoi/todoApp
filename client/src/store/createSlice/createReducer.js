import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isCreateWork: true,
  isTimePicker: false,
};

export const counterSlice = createSlice({
  name: "AppToDo",
  initialState,
  reducers: {
    showCreatWork: (state) => {
      state.isCreateWork = true;
    },
    closeCreatWork: (state) => {
      if (state.isTimePicker === true && state.isCreateWork === true) {
        state.isTimePicker = false;
      } else {
        state.isCreateWork = false;
      }
    },
    showTimePicker: (state) => {
      state.isTimePicker = true;
    },
    closeTimePicker: (state) => {
      state.isTimePicker = false;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  showCreatWork,
  closeCreatWork,
  showTimePicker,
  closeTimePicker,
} = counterSlice.actions;

export default counterSlice.reducer;
