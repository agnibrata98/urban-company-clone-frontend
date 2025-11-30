import { IAddressPayload } from "@/typescript/user.interface";
import axiosInstance from "../axios/axios";

export const addAddressAPI = async (payload: IAddressPayload) => {
  const res = await axiosInstance.post("/api/user/address", payload);
  return res.data;
};