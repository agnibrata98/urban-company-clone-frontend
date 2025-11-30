// import { useState } from "react";
// import { useRouter } from "next/router";
// import axiosInstance from "@/api/axios/axios";

// export default function BookingPage() {
//   const router = useRouter();
//   const { serviceId } = router.query;

//   const [bookingDate, setBookingDate] = useState("");
//   const [timeSlot, setTimeSlot] = useState("");

//   const handleCheckout = async () => {
//     if (!serviceId) {
//       alert("Service ID missing");
//       return;
//     }

//     try {
//       const res = await axiosInstance.post(
//         `/api/stripe/${serviceId}/create-checkout-session`,
//         {
//           bookingDate,
//           timeSlot
//           // ⭐ NO amount, NO addressIndex
//         }
//       );

//       if (res.data.success) {
//         window.location.href = res.data.url;
//       } else {
//         alert("Something went wrong");
//       }
//     } catch (err: any) {
//       alert(err.response?.data?.message || "Checkout failed");
//     }
//   };

//   return (
//     <div style={{ maxWidth: "500px", margin: "50px auto" }}>
//       <h2>Enter Booking Details</h2>

//       <label>Booking Date:</label>
//       <input type="date" 
//              value={bookingDate}
//              onChange={(e) => setBookingDate(e.target.value)}
//       />

//       <label>Time Slot:</label>
//       <input type="text"
//              value={timeSlot}
//              onChange={(e) => setTimeSlot(e.target.value)}
//       />

//       <button onClick={handleCheckout}>Proceed to Checkout</button>
//     </div>
//   );
// }





import { useState } from "react";
import { useRouter } from "next/router";
import axiosInstance from "@/api/axios/axios";

import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
} from "@mui/material";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";

export default function BookingPage() {
  const router = useRouter();
  const { serviceId } = router.query;

  const [bookingDate, setBookingDate] = useState("");
  const [startTime, setStartTime] = useState<Dayjs | null>(null); // MUI Time picker value
  const [errors, setErrors] = useState({
    bookingDate: "",
    startTime: "",
  });

  // VALIDATION
  const validate = () => {
    let isValid = true;
    const newErrors: any = { bookingDate: "", startTime: "" };

    if (!bookingDate) {
      newErrors.bookingDate = "Booking date is required";
      isValid = false;
    }
    if (!startTime) {
      newErrors.startTime = "Please select a time";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleCheckout = async () => {
    if (!validate()) return;

    if (!serviceId) {
      alert("Service ID missing");
      return;
    }

    // ⭐ AUTO-GENERATE TIME SLOT (2 hours)
    const endTime = dayjs(startTime).add(2, "hour");

    const finalTimeSlot = `${dayjs(startTime).format("hh:mm A")} - ${endTime.format(
      "hh:mm A"
    )}`;

    try {
      const res = await axiosInstance.post(
        `/api/stripe/${serviceId}/create-checkout-session`,
        {
          bookingDate,
          timeSlot: finalTimeSlot,
        }
      );

      if (res.data.success) {
        window.location.href = res.data.url;
      } else {
        alert("Something went wrong");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Checkout failed");
    }
  };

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
        <CardContent>
          <Typography variant="h4" fontWeight="bold" textAlign="center" gutterBottom>
            Book Your Service
          </Typography>

          {/* BOOKING DATE */}
          <TextField
            type="date"
            fullWidth
            label="Select Booking Date"
            InputLabelProps={{ shrink: true }}
            value={bookingDate}
            error={!!errors.bookingDate}
            helperText={errors.bookingDate}
            onChange={(e) => setBookingDate(e.target.value)}
            sx={{ marginTop: "25px" }}
          />

          {/* TIME PICKER */}
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <TimePicker
              label="Select Start Time"
              value={startTime}
              onChange={(newValue) => setStartTime(newValue)}
              slotProps={{
                textField: {
                  fullWidth: true,
                  error: !!errors.startTime,
                  helperText: errors.startTime,
                  sx: { marginTop: "25px" },
                },
              }}
            />
          </LocalizationProvider>

          {/* BUTTON */}
          <Button
            fullWidth
            variant="contained"
            onClick={handleCheckout}
            sx={{
              marginTop: "35px",
              padding: "12px",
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
            Proceed to Checkout
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
