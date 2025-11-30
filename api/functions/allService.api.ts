import { IServiceResponse } from "@/typescript/cms.interface";
import axiosInstance from "../axios/axios";
import { endpoints } from "../endPoints/endPoints";

export const fetchServices = async () => {
  const { data } = await axiosInstance.get<IServiceResponse>(endpoints.service.services);
  return data.data; // return only the array of services
};