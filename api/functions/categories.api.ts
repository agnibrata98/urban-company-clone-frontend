import { BrowseCategoriesResponse } from "@/typescript/cms.interface";
import axiosInstance from "../axios/axios";
import { endpoints } from "../endPoints/endPoints";

export const fetchAllCategories = async (): Promise<BrowseCategoriesResponse> => {
  const res = await axiosInstance.get<BrowseCategoriesResponse>(
    endpoints.service.categories
  );

  return res.data;
};
