import { MutationFunction } from "@tanstack/react-query";
import { endpoints } from "../endPoints/endPoints";
import axiosInstance from "../axios/axios";
import { VerifyAccountProps } from "@/typescript/auth.interface";

export const verifyAccountFn: MutationFunction<VerifyAccountProps> = async payload => {
  const res = await axiosInstance.post<VerifyAccountProps>(
    endpoints.auth.verifyAccount,
    payload
  );

  return res.data;
};