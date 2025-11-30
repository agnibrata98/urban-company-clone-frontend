import axiosInstance from "../axios/axios";

export const logoutApi = async () => {
  const res = await axiosInstance.post("/api/auth/logout", {}, { withCredentials: true });
  return res.data;
};