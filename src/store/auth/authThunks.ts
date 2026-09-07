import { createAsyncThunk } from "@reduxjs/toolkit";
import authService from "../../services/auth/authService";

import { saveAuth, clearAuth } from "../../utils/auth/authStorage";

import { login, logout } from "./authSlice";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (
    {
      email,
      password,
    }: {
      email: string;
      password: string;
    },
    { dispatch }
  ) => {
    const result = await authService.login(email, password);

    saveAuth(result.token, result.user);

    dispatch(login(result));

    return result;
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { dispatch }) => {
    clearAuth();

    dispatch(logout());
  }
);