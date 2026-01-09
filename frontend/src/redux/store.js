import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./userSlice";
import messageSlice from "./messageSlice";
import socketSlice from "./socketSlice";

export const store = configureStore({
    reducer: {
    user: userSlice.reducer,
    messages: messageSlice.reducer,
      socket: socketSlice.reducer
  },
});
