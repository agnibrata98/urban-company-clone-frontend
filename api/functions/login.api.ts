import { MutationFunction } from "@tanstack/react-query";
import { endpoints } from "../endPoints/endPoints";
import axiosInstance from "../axios/axios";
import { LoginBody, LoginResponse } from "@/typescript/auth.interface";

export const loginFn = async (payload: LoginBody): Promise<LoginResponse> => {
  const res = await axiosInstance.post<LoginResponse>(
    "/api/auth/login",
    payload
  );

  return res.data;
};
