import { MutationFunction } from "@tanstack/react-query";
import { endpoints } from "../endPoints/endPoints";
import axiosInstance from "../axios/axios";
import { RegisterPayload, RegisterResponse } from "@/typescript/auth.interface";

export const registerFn: MutationFunction<RegisterResponse> = async payload => {
  const res = await axiosInstance.post<RegisterPayload>(
    endpoints.auth.register,
    payload
  );

  return res.data;
};