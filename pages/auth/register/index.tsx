import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Avatar,
  IconButton,
  InputAdornment,
  FormControl,
  InputLabel,
  OutlinedInput,
} from '@mui/material';
import { Visibility, VisibilityOff, CloudUpload } from '@mui/icons-material';
import { useRegisterMutation } from '@/customHooks/auth.query.hooks';
import toast from 'react-hot-toast';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { RegisterPayload } from '@/typescript/auth.interface';

const RegistrationForm = () => {
    const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      address: '',
      password: '',
      profileImage: null,
    },
  });

  const [showPassword, setShowPassword] = React.useState(false);
  const [selectedFile, setSelectedFile] = React.useState(null);
  const [img, setImg] = React.useState(null);


  // register mutation

  const { mutate, isPending, isError, error } = useRegisterMutation()

  // on submit function for  register
  const onSubmit = (formData: RegisterPayload) => {
    const formdata = new FormData();
    formdata.append("name", formData.name);
    formdata.append("email", formData.email);
    formdata.append("password", formData.password);
    // for image
    if (selectedFile) {
      formdata.append("profilePic", selectedFile);
    }

    mutate(formdata, {
      onSuccess: (data: any) => {
        // console.log(data, "data");
        toast.success(data.message);
        sessionStorage.setItem("email", formData.email);
        router.push("/auth/verify");
      },
      onError: (error: any) => {
        // console.log(error, "error");
        toast.error(error.response.data.msg);
      },
    });

    // console.log(formData);
  };

  // const handleImageChange = (event, onChange) => {
  //   const file = event.target.files[0];
  //   if (file) {
  //     onChange(file);
  //     // Create preview URL
  //     const reader = new FileReader();
  //     reader.onload = (e) => setImg(e.target.result);
  //     reader.readAsDataURL(file);
  //   }
  // };

  const handleClickShowPassword = () => {
    setShowPassword((show) => !show);
  };

  return (
    <Container 
      maxWidth="sm" 
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '20px'
      }}
    >
      <Paper
        elevation={8}
        sx={{
          padding: '40px',
          borderRadius: '16px',
          background: 'white',
          width: '100%',
          maxWidth: '500px'
        }}
      >
        <Typography
          variant="h4"
          component="h1"
          align="center"
          gutterBottom
          sx={{
            background: 'linear-gradient(45deg, #667eea, #764ba2)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            fontWeight: 'bold',
            marginBottom: '30px'
          }}
        >
          Create Account
        </Typography>

        <form>
          {/* Profile Image Upload */}
          <Box sx={{ textAlign: 'center', marginBottom: '30px' }}>
            {/* <input
              accept="image/*"
              style={{ display: 'none' }}
              id="profile-image-upload"
              type="file"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  // You would typically set this value in your form state
                  const reader = new FileReader();
                  reader.onload = (e) => setImg(e.target.result);
                  reader.readAsDataURL(file);
                }
              }}
            /> */}
            <input
                accept="image/*"
                style={{ display: 'none' }}
                id="profile-image-upload"
                type="file"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const file = e.target.files[0];
                    if (file) {
                    setSelectedFile(file); // ✅ store the real file
                    const reader = new FileReader();
                    reader.onload = (event) => setImg(event.target.result); // for preview only
                    reader.readAsDataURL(file);
                    }
                }}
            />

            <label htmlFor="profile-image-upload">
              <IconButton component="span">
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    margin: '0 auto',
                    border: '3px solid #667eea',
                    cursor: 'pointer',
                    backgroundColor: '#f5f5f5'
                  }}
                  src={img}
                >
                  <CloudUpload sx={{ fontSize: 40, color: '#667eea' }} />
                </Avatar>
              </IconButton>
            </label>
            <Typography variant="body2" color="textSecondary" sx={{ marginTop: '8px' }}>
              Click to upload profile image
            </Typography>
          </Box>

          {/* Name Field */}
          <Controller
            name="name"
            control={control}
            rules={{
              required: 'Name is required',
              minLength: {
                value: 2,
                message: 'Name must be at least 2 characters',
              },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Full Name"
                variant="outlined"
                fullWidth
                margin="normal"
                error={!!errors.name}
                helperText={errors.name?.message}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px',
                    '&:hover fieldset': {
                      borderColor: '#667eea',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    },
                  },
                }}
              />
            )}
          />

          {/* Email Field */}
          <Controller
            name="email"
            control={control}
            rules={{
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Email Address"
                variant="outlined"
                fullWidth
                margin="normal"
                error={!!errors.email}
                helperText={errors.email?.message}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px',
                    '&:hover fieldset': {
                      borderColor: '#667eea',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    },
                  },
                }}
              />
            )}
          />

          {/* Phone Field */}
          {/* <Controller
            name="phone"
            control={control}
            rules={{
              required: 'Phone number is required',
              pattern: {
                value: /^[+]?[\d\s-()]+$/,
                message: 'Invalid phone number',
              },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Phone Number"
                variant="outlined"
                fullWidth
                margin="normal"
                error={!!errors.phone}
                helperText={errors.phone?.message}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px',
                    '&:hover fieldset': {
                      borderColor: '#667eea',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    },
                  },
                }}
              />
            )}
          /> */}

          {/* Address Field */}
          {/* <Controller
            name="address"
            control={control}
            rules={{
              required: 'Address is required',
              minLength: {
                value: 5,
                message: 'Address must be at least 5 characters',
              },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Address"
                variant="outlined"
                fullWidth
                margin="normal"
                multiline
                rows={3}
                error={!!errors.address}
                helperText={errors.address?.message}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px',
                    '&:hover fieldset': {
                      borderColor: '#667eea',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    },
                  },
                }}
              />
            )}
          /> */}

          {/* Password Field */}
          <Controller
            name="password"
            control={control}
            rules={{
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            pattern: {
                value: /^[A-Za-z\d]{8,}$/,
                message: 'Password must be at least 8 characters long and can contain letters or numbers',
            }
            }}
            render={({ field }) => (
              <FormControl variant="outlined" fullWidth margin="normal">
                <InputLabel htmlFor="password">Password</InputLabel>
                <OutlinedInput
                  {...field}
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  error={!!errors.password}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  label="Password"
                  sx={{
                    borderRadius: '8px',
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#667eea',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#667eea',
                    },
                  }}
                />
                {errors.password && (
                  <Typography variant="caption" color="error" sx={{ marginLeft: '14px', marginTop: '4px' }}>
                    {errors.password.message}
                  </Typography>
                )}
              </FormControl>
            )}
          />

          {/* Submit Button */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            sx={{
              marginTop: '30px',
              padding: '12px',
              borderRadius: '8px',
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              fontWeight: 'bold',
              fontSize: '16px',
              textTransform: 'none',
              '&:hover': {
                background: 'linear-gradient(45deg, #5a6fd8, #6a4190)',
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
              },
              transition: 'all 0.3s ease',
            }}
            onClick={handleSubmit(onSubmit)}
          >
            Create Account
          </Button>
        </form>

        <Typography
          variant="body2"
          align="center"
          sx={{
            marginTop: '20px',
            color: 'text.secondary'
          }}
        >
          Already have an account?{' '}
          <Button
            variant="text"
            component={Link}
            href='/auth/login'
            sx={{
              color: '#667eea',
              fontWeight: 'bold',
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'transparent',
                color: '#764ba2',
              },
            }}
          >
            Sign In
          </Button>
        </Typography>
      </Paper>
    </Container>
  );
};

export default RegistrationForm;