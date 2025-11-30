import { IServiceCategoryResponse } from "@/typescript/cms.interface";
import axiosInstance from "../axios/axios";
import { endpoints } from "../endPoints/endPoints";

export const fetchServicesByCategory = async (categoryId: string) => {
  const res = await axiosInstance.get<IServiceCategoryResponse>(
    `${endpoints.service.servicesByCategory}/${categoryId}`
  );
  return res.data;
};
