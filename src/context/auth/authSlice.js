import { createSlice } from "@reduxjs/toolkit";
import { saveAuth, getToken, getUser, clearAuth } from "../../utils/auth/authStorage";

const token = getToken();
const user = getUser();

const initialState = {
  user: user,
  token: token,
  isAuthenticated: !!token,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    login: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;

      saveAuth(
        action.payload.token,
        action.payload.user
      );
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;

      clearAuth();
    },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;