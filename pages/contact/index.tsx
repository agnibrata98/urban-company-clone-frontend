import React, { useState } from 'react';
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Alert,
  InputAdornment,
  Divider
} from '@mui/material';
import {
  Phone,
  Email,
  LocationOn,
  Send,
  AccessTime
} from '@mui/icons-material';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState<null | string>(null);

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitStatus('success');
    setTimeout(() => setSubmitStatus(null), 5000);
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  return (
    <Container 
      maxWidth="lg" 
      sx={{ 
        padding: { xs: '20px', md: '40px' },
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Paper
        elevation={8}
        sx={{
          width: '100%',
          borderRadius: '20px',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          position: 'relative'
        }}
      >
        {/* Background decoration */}
        <Box
          sx={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '-30px',
            left: '-30px',
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }}
        />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            minHeight: '600px'
          }}
        >
          {/* Contact Information Section */}
          <Box
            sx={{
              flex: '0 0 40%',
              background: 'rgba(255, 255, 255, 0.95)',
              padding: '40px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              position: 'relative',
              zIndex: 1
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 'bold',
                marginBottom: '30px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Get In Touch
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: '#666',
                marginBottom: '40px',
                lineHeight: '1.6'
              }}
            >
              Ready to transform your home? Our expert team is here to help with all your service needs. Contact us today for a free consultation!
            </Typography>

            {/* Contact Info Items */}
            <Box sx={{ marginBottom: '30px' }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '20px',
                  padding: '15px',
                  borderRadius: '10px',
                  background: 'rgba(102, 126, 234, 0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'rgba(102, 126, 234, 0.2)',
                    transform: 'translateX(5px)'
                  }
                }}
              >
                <Phone
                  sx={{
                    color: '#667eea',
                    marginRight: '15px',
                    fontSize: '24px'
                  }}
                />
                <Box>
                  <Typography variant="body2" sx={{ color: '#999', fontSize: '12px' }}>
                    PHONE
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#333' }}>
                    +1 (555) 123-4567
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '20px',
                  padding: '15px',
                  borderRadius: '10px',
                  background: 'rgba(102, 126, 234, 0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'rgba(102, 126, 234, 0.2)',
                    transform: 'translateX(5px)'
                  }
                }}
              >
                <Email
                  sx={{
                    color: '#667eea',
                    marginRight: '15px',
                    fontSize: '24px'
                  }}
                />
                <Box>
                  <Typography variant="body2" sx={{ color: '#999', fontSize: '12px' }}>
                    EMAIL
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#333' }}>
                    hello@homeservice.com
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '20px',
                  padding: '15px',
                  borderRadius: '10px',
                  background: 'rgba(102, 126, 234, 0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'rgba(102, 126, 234, 0.2)',
                    transform: 'translateX(5px)'
                  }
                }}
              >
                <LocationOn
                  sx={{
                    color: '#667eea',
                    marginRight: '15px',
                    fontSize: '24px'
                  }}
                />
                <Box>
                  <Typography variant="body2" sx={{ color: '#999', fontSize: '12px' }}>
                    ADDRESS
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#333' }}>
                    123 Service St, City, State 12345
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '15px',
                  borderRadius: '10px',
                  background: 'rgba(102, 126, 234, 0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'rgba(102, 126, 234, 0.2)',
                    transform: 'translateX(5px)'
                  }
                }}
              >
                <AccessTime
                  sx={{
                    color: '#667eea',
                    marginRight: '15px',
                    fontSize: '24px'
                  }}
                />
                <Box>
                  <Typography variant="body2" sx={{ color: '#999', fontSize: '12px' }}>
                    BUSINESS HOURS
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#333' }}>
                    Mon - Sun: 7AM - 10PM
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Contact Form Section */}
          <Box
            sx={{
              flex: '0 0 60%',
              padding: '40px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              background: 'white'
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 'bold',
                marginBottom: '10px',
                color: '#333'
              }}
            >
              Send us a Message
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: '#666',
                marginBottom: '30px'
              }}
            >
              Fill out the form below and we'll get back to you within 24 hours.
            </Typography>

            {submitStatus === 'success' && (
              <Alert severity="success" sx={{ marginBottom: '20px' }}>
                Thank you for your message! We'll contact you soon.
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  gap: '20px',
                  marginBottom: '20px'
                }}
              >
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                      '&:hover fieldset': {
                        borderColor: '#667eea'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#667eea'
                      }
                    }
                  }}
                />
                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                      '&:hover fieldset': {
                        borderColor: '#667eea'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#667eea'
                      }
                    }
                  }}
                />
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  gap: '20px',
                  marginBottom: '20px'
                }}
              >
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Phone sx={{ color: '#667eea', fontSize: '20px' }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                      '&:hover fieldset': {
                        borderColor: '#667eea'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#667eea'
                      }
                    }
                  }}
                />
                <TextField
                  fullWidth
                  label="Service Needed"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  select
                  SelectProps={{
                    native: true,
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                      '&:hover fieldset': {
                        borderColor: '#667eea'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#667eea'
                      }
                    }
                  }}
                >
                  <option value=""></option>
                  <option value="cleaning">Home Cleaning</option>
                  <option value="repair">Repair Services</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="installation">Installation</option>
                  <option value="other">Other Services</option>
                </TextField>
              </Box>

              <TextField
                fullWidth
                label="Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                multiline
                rows={4}
                required
                sx={{
                  marginBottom: '30px',
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '10px',
                    '&:hover fieldset': {
                      borderColor: '#667eea'
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea'
                    }
                  }
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                endIcon={<Send />}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '10px',
                  padding: '12px 40px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  textTransform: 'none',
                  boxShadow: '0 4px 15px 0 rgba(102, 126, 234, 0.3)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 25px 0 rgba(102, 126, 234, 0.4)',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  }
                }}
              >
                Send Message
              </Button>
            </Box>

            <Divider sx={{ margin: '30px 0' }} />

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px'
              }}
            >
              <Typography variant="body2" sx={{ color: '#666' }}>
                ⚡ Quick Response Guaranteed
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                🛠️ Professional Service
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                💯 Satisfaction Guaranteed
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default ContactPage;