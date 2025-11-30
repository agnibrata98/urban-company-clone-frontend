// pages/feedback/[bookingId].tsx
import { useRouter } from "next/router";
import { useState } from "react";

import {
  Box,
  Button,
  TextField,
  Typography,
  Rating,
  CircularProgress,
  Paper,
} from "@mui/material";

import { useSubmitFeedback } from "@/customHooks/cms.query.hooks";

export default function FeedbackPage() {
  const router = useRouter();
  const { bookingId } = router.query;

  const [rating, setRating] = useState<number | null>(4);
  const [comment, setComment] = useState("");

  const mutation = useSubmitFeedback();

  const handleSubmit = () => {
    if (!bookingId) return;

    mutation.mutate({
      bookingId: bookingId as string,
      data: {
        rating: rating || 0,
        comment,
      },
    });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
        padding: "20px",
      }}
    >
      <Paper
        elevation={4}
        sx={{
          padding: "30px",
          width: "100%",
          maxWidth: "480px",
          borderRadius: "12px",
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: 600, marginBottom: "15px", textAlign: "center" }}
        >
          Submit Feedback
        </Typography>

        <Typography variant="body2" sx={{ mb: 2, textAlign: "center", color: "#666" }}>
          Booking ID: <b>{bookingId}</b>
        </Typography>

        {/* Rating */}
        <Box sx={{ mb: 2 }}>
          <Typography sx={{ fontWeight: 500, marginBottom: "5px" }}>
            Rating:
          </Typography>
          <Rating
            value={rating}
            onChange={(event, newValue) => setRating(newValue)}
            size="large"
          />
        </Box>

        {/* Comment */}
        <TextField
          label="Comment"
          fullWidth
          multiline
          rows={4}
          sx={{ mb: 2 }}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit}
          disabled={mutation.isPending}
          sx={{
            backgroundColor: "#1976d2",
            padding: "10px 0",
            fontSize: "16px",
          }}
        >
          {mutation.isPending ? <CircularProgress size={26} /> : "Submit Feedback"}
        </Button>

        {mutation.isSuccess && (
          <Typography
            sx={{
              mt: 2,
              color: "green",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            Feedback submitted successfully!
          </Typography>
        )}

        {mutation.isError && (
          <Typography
            sx={{
              mt: 2,
              color: "red",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            Failed: {(mutation.error as any)?.response?.data?.message}
          </Typography>
        )}
      </Paper>
    </Box>
  );
}
