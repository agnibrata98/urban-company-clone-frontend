import React from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Container,
  InputAdornment,
  IconButton,
  CircularProgress
} from '@mui/material';
import { Visibility, VisibilityOff, Email, Lock } from '@mui/icons-material';
import { useLoginMutation } from '@/customHooks/auth.query.hooks';
import toast from 'react-hot-toast';
import { useRouter } from 'next/router';
import { Cookies } from 'react-cookie';

const LoginPage = () => {
    const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);
//   const [isLoading, setIsLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // login mutation
  const { mutate, isPending } = useLoginMutation();

  const cookie = new Cookies();

  // on submit function for login
    const onSubmit = (formData: FieldValues) => {
        const body = {
            email: formData.email,
            password: formData.password,
        };

        mutate(body, {
            onSuccess: (data) => {
            toast.success(data.message);
            router.push("/user/user-dashboard");
            },

            onError: (error: any) => {
            toast.error(error.response?.data?.message || "Login failed");
            },
        });
    };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
  <Container
    component="main"
    maxWidth="xs"
    sx={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      p: 2,
    }}
  >
    <Paper
      elevation={8}
      sx={{
        p: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        borderRadius: 3,
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(10px)",
        width: "100%",
      }}
    >
      <Box sx={{ textAlign: "center", mb: 3 }}>
        <Typography
          component="h1"
          variant="h4"
          sx={{
            background: "linear-gradient(45deg, #667eea, #764ba2)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            fontWeight: "bold",
            mb: 1,
          }}
        >
          Welcome Back
        </Typography>

        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          Sign in to your account to continue
        </Typography>
      </Box>

      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: "100%" }}>
        {/* EMAIL */}
        <TextField
          fullWidth
          label="Email Address"
          variant="outlined"
          margin="normal"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
          error={!!errors.email}
          helperText={(errors.email?.message as string) || " "}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Email />
              </InputAdornment>
            ),
          }}
          sx={{
            mb: 2,
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
            },
          }}
        />

        {/* PASSWORD */}
        <TextField
          fullWidth
          label="Password"
          type={showPassword ? "text" : "password"}
          variant="outlined"
          margin="normal"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
          error={!!errors.password}
          helperText={(errors.password?.message as string) || " "}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Lock />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={handleClickShowPassword} edge="end">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
            },
          }}
        />

        {/* SUBMIT BUTTON */}
        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{
            mt: 2,
            mb: 2,
            py: 1.5,
            borderRadius: 2,
            background: "linear-gradient(45deg, #667eea, #764ba2)",
            fontSize: "1.1rem",
            fontWeight: "bold",
            textTransform: "none",
          }}
        >
          {isPending ? <CircularProgress size={24} sx={{ color: "white" }} /> : "Sign In"}
        </Button>

        {/* LINKS */}
        <Box sx={{ textAlign: "center", mt: 2 }}>
          <Typography variant="body2">
            <a href="/auth/forgot-password">Forgot your password?</a>
          </Typography>

          <Typography variant="body2" sx={{ mt: 1 }}>
            Don’t have an account? <a href="/auth/register">Sign up</a>
          </Typography>
        </Box>
      </Box>
    </Paper>
  </Container>
);

};

export default LoginPage;