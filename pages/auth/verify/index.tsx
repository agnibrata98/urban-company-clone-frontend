// import React, { useState, useEffect } from 'react';
// import {
//   Container,
//   Paper,
//   Typography,
//   TextField,
//   Button,
//   Box,
//   Alert,
//   CircularProgress,
//   Grid,
//   Chip,
// } from '@mui/material';
// import { Email, Security } from '@mui/icons-material';
// import { useRouter } from 'next/router';

// const VerifyAccount = () => {
//   const router = useRouter();
//   const [formData, setFormData] = useState({
//     otp: '',
//   });
//   const [email, setEmail] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');

//   useEffect(() => {
//     // Retrieve email from session storage on component mount
//     const storedEmail = sessionStorage.getItem('email');
//     if (storedEmail) {
//       setEmail(storedEmail);
//     } else {
//       setError('No email found. Please start the verification process again.');
//     }
//   }, []);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//     // Clear errors when user starts typing
//     if (error) setError('');
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     setSuccess('');

//     try {
//       // Check if email exists
//       if (!email) {
//         setError('Email not found. Please start the verification process again.');
//         setLoading(false);
//         return;
//       }

//       // OTP validation (6 digits)
//       const otpRegex = /^\d{6}$/;
//       if (!otpRegex.test(formData.otp)) {
//         setError('OTP must be exactly 6 digits');
//         setLoading(false);
//         return;
//       }

//       // API call to verify account
//       const response = await fetch('/verify-otp', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           email: email,
//           otp: formData.otp,
//         }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setSuccess('Account verified successfully! Redirecting...');
//         // Clear the email from session storage after successful verification
//         sessionStorage.removeItem('verificationEmail');
//         // Redirect to login or dashboard after 2 seconds
//         setTimeout(() => {
//           router.push('/auth/login');
//         }, 2000);
//       } else {
//         setError(data.message || 'Verification failed. Please try again.');
//       }
//     } catch (err) {
//       setError('Network error. Please check your connection and try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

// //   const handleResendOTP = async () => {
// //     if (!email) {
// //       setError('Email not found. Please start the verification process again.');
// //       return;
// //     }

// //     setLoading(true);
// //     setError('');

// //     try {
// //       const response = await fetch('/api/resend-otp', {
// //         method: 'POST',
// //         headers: {
// //           'Content-Type': 'application/json',
// //         },
// //         body: JSON.stringify({ email: email }),
// //       });

// //       const data = await response.json();

// //       if (response.ok) {
// //         setSuccess('New verification code sent to your email!');
// //       } else {
// //         setError(data.message || 'Failed to resend verification code. Please try again.');
// //       }
// //     } catch (err) {
// //       setError('Network error. Please try again.');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

//   const handleUseDifferentEmail = () => {
//     // Clear session storage and redirect to signup/registration page
//     sessionStorage.removeItem('verificationEmail');
//     router.push('/auth/register'); // Change this to your registration page route
//   };

//   return (
//     <Container component="main" maxWidth="sm">
//       <Box
//         sx={{
//           minHeight: '100vh',
//           display: 'flex',
//           flexDirection: 'column',
//           justifyContent: 'center',
//           alignItems: 'center',
//           py: 4,
//         }}
//       >
//         <Paper
//           elevation={8}
//           sx={{
//             padding: 4,
//             display: 'flex',
//             flexDirection: 'column',
//             alignItems: 'center',
//             borderRadius: 2,
//             width: '100%',
//           }}
//         >
//           {/* Header Section */}
//           <Box
//             sx={{
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'center',
//               mb: 3,
//             }}
//           >
//             <Security
//               sx={{
//                 fontSize: 48,
//                 color: 'primary.main',
//                 mb: 2,
//               }}
//             />
//             <Typography component="h1" variant="h4" fontWeight="bold" gutterBottom>
//               Verify Your Account
//             </Typography>
//             <Typography variant="body1" color="text.secondary" textAlign="center">
//               Enter the 6-digit verification code sent to your email address
//             </Typography>
//           </Box>

//           {/* Email Display */}
//           {email && (
//             <Box sx={{ width: '100%', mb: 3 }}>
//               <Typography variant="body2" color="text.secondary" gutterBottom>
//                 Verification code sent to:
//               </Typography>
//               <Chip
//                 icon={<Email />}
//                 label={email}
//                 variant="outlined"
//                 sx={{ 
//                   width: '100%', 
//                   justifyContent: 'flex-start',
//                   py: 2,
//                   fontSize: '0.9rem'
//                 }}
//               />
//               <Button
//                 onClick={handleUseDifferentEmail}
//                 variant="text"
//                 color="primary"
//                 size="small"
//                 sx={{ mt: 1 }}
//               >
//                 Use different email
//               </Button>
//             </Box>
//           )}

//           {/* Alert Messages */}
//           {error && (
//             <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
//               {error}
//             </Alert>
//           )}
//           {success && (
//             <Alert severity="success" sx={{ width: '100%', mb: 2 }}>
//               {success}
//             </Alert>
//           )}

//           {/* Verification Form */}
//           <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
//             <Grid container spacing={3}>
//               {/* OTP Field */}
//               <Grid item xs={12}>
//                 <TextField
//                   required
//                   fullWidth
//                   id="otp"
//                   label="Verification Code"
//                   name="otp"
//                   value={formData.otp}
//                   onChange={handleChange}
//                   disabled={loading || !email}
//                   inputProps={{
//                     maxLength: 6,
//                     pattern: '[0-9]*',
//                     inputMode: 'numeric',
//                   }}
//                   placeholder="Enter 6-digit code"
//                   InputProps={{
//                     startAdornment: <Security sx={{ color: 'action.active', mr: 1 }} />,
//                   }}
//                   helperText="Enter the 6-digit code sent to your email"
//                 />
//               </Grid>
//             </Grid>

//             {/* Verify Button */}
//             <Button
//               type="submit"
//               fullWidth
//               variant="contained"
//               size="large"
//               disabled={loading || !email}
//               sx={{
//                 mt: 3,
//                 mb: 2,
//                 py: 1.5,
//                 fontSize: '1.1rem',
//               }}
//             >
//               {loading ? (
//                 <CircularProgress size={24} color="inherit" />
//               ) : (
//                 'Verify Account'
//               )}
//             </Button>

//             {/* Resend OTP Section */}
//             <Box
//               sx={{
//                 textAlign: 'center',
//                 mt: 2,
//                 pt: 2,
//                 borderTop: 1,
//                 borderColor: 'divider',
//               }}
//             >
//               <Typography variant="body2" color="text.secondary" gutterBottom>
//                 Didn't receive the code?
//               </Typography>
//               <Button
//                 // onClick={handleResendOTP}
//                 disabled={loading || !email}
//                 variant="text"
//                 color="primary"
//                 size="small"
//               >
//                 Resend Verification Code
//               </Button>
//             </Box>
//           </Box>

//           {/* Additional Help */}
//           <Box sx={{ mt: 3, textAlign: 'center' }}>
//             <Typography variant="body2" color="text.secondary">
//               Having trouble? Check your spam folder or contact support.
//             </Typography>
//           </Box>
//         </Paper>
//       </Box>
//     </Container>
//   );
// };

// export default VerifyAccount;





'use client';

import React, { useEffect, useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
  Grid,
  Chip,
} from '@mui/material';
import { Email, Security } from '@mui/icons-material';
import { useRouter } from 'next/router';
import { useForm, Controller } from 'react-hook-form';
import { useVerifyAccountMutation } from '@/customHooks/auth.query.hooks';

interface FormValues {
  otp: string;
}

const VerifyAccount = () => {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const { control, handleSubmit, formState } = useForm<FormValues>({
    defaultValues: { otp: '' },
    mode: 'onSubmit',
  });

  const { mutate: verifyAccount, isPending } = useVerifyAccountMutation();

  useEffect(() => {
    const storedEmail = sessionStorage.getItem('email');
    if (storedEmail) setEmail(storedEmail);
    else setError('No email found. Please start the verification process again.');
  }, []);

  const onSubmit = (data: FormValues) => {
    if (!email) {
      setError('Email not found. Please start the verification process again.');
      return;
    }

    verifyAccount(
      { email, otp: data.otp },
      {
        onSuccess: (res: any) => {
          console.log('Mutation response:', res); // log to check actual structure

        const status = res?.status || res?.data?.status;
        const message = res?.message || res?.data?.message;
        const success = res?.success || res?.data?.success;
        if (success) {
          setSuccess('Account verified successfully! Redirecting...');
          
          // Remove email and redirect after a small delay
          setTimeout(() => {
            sessionStorage.removeItem('email'); 
            router.push('/auth/login');
          }, 1000);
        } else {
          setError(message || 'Verification failed. Please try again.');
        }
        },
        onError: () => {
          setError('Network error. Please try again.');
        },
      }
    );
  };

  const handleUseDifferentEmail = () => {
    sessionStorage.removeItem('email');
    router.push('/auth/register');
  };

  return (
    <Container component="main" maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          py: 4,
        }}
      >
        <Paper
          elevation={8}
          sx={{ padding: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 2, width: '100%' }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
            <Security sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
            <Typography component="h1" variant="h4" fontWeight="bold" gutterBottom>
              Verify Your Account
            </Typography>
            <Typography variant="body1" color="text.secondary" textAlign="center">
              Enter the 6-digit verification code sent to your email address
            </Typography>
          </Box>

          {email && (
            <Box sx={{ width: '100%', mb: 3 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Verification code sent to:
              </Typography>
              <Chip
                icon={<Email />}
                label={email}
                variant="outlined"
                sx={{ width: '100%', justifyContent: 'flex-start', py: 2, fontSize: '0.9rem' }}
              />
              <Button onClick={handleUseDifferentEmail} variant="text" color="primary" size="small" sx={{ mt: 1 }}>
                Use different email
              </Button>
            </Box>
          )}

          {error && <Alert severity="error" sx={{ width: '100%', mb: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ width: '100%', mb: 2 }}>{success}</Alert>}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
            <Grid container spacing={3}>
              {/* <Grid item xs={12}> */}
              <div style={{ width: '100%', marginBottom: 16 }}>

                <Controller
                  name="otp"
                  control={control}
                  rules={{
                    required: 'OTP is required',
                    pattern: { value: /^\d{6}$/, message: 'OTP must be exactly 6 digits' },
                  }}
                  render={({ field, fieldState }) => (
                    <TextField
                      {...field}
                      required
                      fullWidth
                      id="otp"
                      label="Verification Code"
                      disabled={isPending || !email}
                      inputProps={{ maxLength: 6, inputMode: 'numeric' }}
                      placeholder="Enter 6-digit code"
                      InputProps={{ startAdornment: <Security sx={{ color: 'action.active', mr: 1 }} /> }}
                      helperText={fieldState.error ? fieldState.error.message : 'Enter the 6-digit code sent to your email'}
                      error={!!fieldState.error}
                    />
                  )}
                /></div>
              {/* </Grid> */}
            </Grid>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={isPending || !email}
              sx={{ mt: 3, mb: 2, py: 1.5, fontSize: '1.1rem' }}
            >
              {isPending ? <CircularProgress size={24} color="inherit" /> : 'Verify Account'}
            </Button>

            <Box sx={{ textAlign: 'center', mt: 2, pt: 2, borderTop: 1, borderColor: 'divider' }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Didn't receive the code?
              </Typography>
              <Button disabled={isPending || !email} variant="text" color="primary" size="small">
                Resend Verification Code
              </Button>
            </Box>
          </Box>

          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Having trouble? Check your spam folder or contact support.
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default VerifyAccount;
