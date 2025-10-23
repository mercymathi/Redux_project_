import { createSlice } from "@reduxjs/toolkit";

// Initial state of the bank
const initialState = {
  balance: [],
};

const bankSlice = createSlice({
  name: "bank",
  initialState,
  reducers: {
    deposit: (state, action) => {
      state.balance += action.payload;
    },
    withdraw: (state, action) => {
      state.balance -= action.payload;
    },
  },
});

export const { deposit, withdraw } = bankSlice.actions;
export default bankSlice.reducer;
