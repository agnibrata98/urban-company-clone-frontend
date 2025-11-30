import { addAddressAPI } from "@/api/functions/addAddress.api";
import { fetchServices } from "@/api/functions/allService.api";
import { fetchAllCategories } from "@/api/functions/categories.api";
import { submitFeedbackApi } from "@/api/functions/feedback.api";
import { fetchServicesByCategory } from "@/api/functions/services.api";
import { BrowseCategoriesResponse } from "@/typescript/cms.interface";
import { IAddressPayload } from "@/typescript/user.interface";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useBrowseCategories = () => {
  return useQuery<BrowseCategoriesResponse>({
    queryKey: ["BROWSE_CATEGORIES"],
    queryFn: fetchAllCategories
  });
};

export const useServicesByCategory = (categoryId: string) =>
  useQuery({
    queryKey: ["SERVICES_BY_CATEGORY", categoryId],
    queryFn: () => fetchServicesByCategory(categoryId),
    enabled: !!categoryId // important!
  });

export const useSubmitFeedback = () => {
  return useMutation({
    mutationFn: submitFeedbackApi
  });
};

// for fetching all services
export const useServices = () => {
  return useQuery({
    queryKey: ["SERVICES"],
    queryFn: fetchServices
  });
};



export const useAddAddressMutation = () => {
  return useMutation({
    mutationFn: (payload: IAddressPayload) => addAddressAPI(payload),
  });
};