import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";

export default function SuccessPage() {
  const router = useRouter();
  const { session_id } = router.query;

  const [message, setMessage] = useState("Verifying payment...");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    if (!router.isReady) return; // ⬅️ WAIT UNTIL QUERY IS READY
    // Basic validation for missing session ID
    if (!session_id) {
      // setError("Missing payment session. Please try again.");
      // setLoading(false);
      return;
    }

    const confirmPayment = async () => {
      try {
        const token = localStorage.getItem("accessToken");

        const res = await axios.post(
          "http://localhost:8000/api/stripe/confirm",
          { sessionId: session_id },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.data.success) {
          setMessage("Payment Successful! Booking Created!");
        } else {
          setMessage("Payment Verified, But Booking Already Exists.");
        }
      } catch (err: any) {
        setMessage(err.response?.data?.message || "Payment verification failed.");
      } finally {
        setLoading(false);
      }
    };

    confirmPayment();
  }, [router.isReady,session_id]);

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fa",
        padding: "20px",
      }}
    >
      <Card
        elevation={4}
        sx={{
          width: "100%",
          maxWidth: "500px",
          padding: "30px",
          borderRadius: "16px",
          background: "white",
        }}
      >
        <CardContent sx={{ textAlign: "center" }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Payment Success
          </Typography>

          {/* Error for missing session ID */}
          {error ? (
            <Typography
              variant="body1"
              color="error"
              sx={{ fontSize: "18px", marginTop: "20px" }}
            >
              {error}
            </Typography>
          ) : loading ? (
            <Box sx={{ marginTop: "20px" }}>
              <CircularProgress size={40} />
              <Typography
                sx={{ marginTop: "15px", fontSize: "18px", color: "#555" }}
              >
                Verifying payment...
              </Typography>
            </Box>
          ) : (
            <Typography
              variant="body1"
              sx={{
                marginTop: "20px",
                fontSize: "18px",
                color: message.includes("Successful") ? "green" : "#444",
              }}
            >
              {message}
            </Typography>
          )}

          {!loading && (
            <Button
              onClick={() => router.push("/")}
              variant="contained"
              sx={{
                marginTop: "35px",
                padding: "10px 25px",
                fontSize: "16px",
                borderRadius: "10px",
                background: "linear-gradient(45deg, #1976d2, #42a5f5)",
                color: "white",
                textTransform: "none",
                "&:hover": {
                  background: "linear-gradient(45deg, #1565c0, #1e88e5)",
                },
              }}
            >
              Go to Home
            </Button>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
