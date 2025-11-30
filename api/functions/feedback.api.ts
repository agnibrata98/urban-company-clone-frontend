import axiosInstance from "../axios/axios";

export const submitFeedbackApi = async ({
  bookingId,
  data,
}: {
  bookingId: string;
  data: {
    rating: number;
    comment: string;
  };
}) => {
  const res = await axiosInstance.post(`/api/feedback/${bookingId}`, data);
  return res.data;
};