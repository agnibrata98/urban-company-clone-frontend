import { IUserDashboardResponse } from "@/typescript/user.interface";
import axiosInstance from "../axios/axios";
import { endpoints } from "../endPoints/endPoints";

export const fetchUserDashboard = async () => {
  const res = await axiosInstance.get<IUserDashboardResponse>(
    endpoints.auth.userDashboard
  );
  return res.data;
};
