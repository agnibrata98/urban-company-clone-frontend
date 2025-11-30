import React, { useState } from 'react';
import Head from 'next/head';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Container,
  TextField,
  Paper,
  Chip,
  Rating,
  Avatar,
  IconButton,
  AppBar,
  Toolbar,
} from '@mui/material';
import {
  Phone,
  Email,
  LocationOn,
  Star,
  CleaningServices,
  Plumbing,
  ElectricalServices,
  // Carpentry,
  // Gardening,
  HomeRepairService,
  Menu as MenuIcon,
} from '@mui/icons-material';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import PlumbingIcon from '@mui/icons-material/Plumbing';
import ElectricalServicesIcon from '@mui/icons-material/ElectricalServices';
import CarpenterIcon from '@mui/icons-material/Carpenter';
import YardIcon from '@mui/icons-material/Yard';
import HomeRepairServiceIcon from '@mui/icons-material/HomeRepairService';
import { useServices } from '@/customHooks/cms.query.hooks';
import Link from 'next/link';



const iconMap: Record<string, JSX.Element> = {
  'House Cleaning': <CleaningServicesIcon sx={{ fontSize: 40, color: '#2196f3' }} />,
  Plumbing: <PlumbingIcon sx={{ fontSize: 40, color: '#2196f3' }} />,
  Electrical: <ElectricalServicesIcon sx={{ fontSize: 40, color: '#2196f3' }} />,
  Carpentry: <CarpenterIcon sx={{ fontSize: 40, color: '#2196f3' }} />,
  Gardening: <YardIcon sx={{ fontSize: 40, color: '#2196f3' }} />,
  'General Repair': <HomeRepairServiceIcon sx={{ fontSize: 40, color: '#2196f3' }} />,
};

const HomeServicePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const { data: services, isLoading, error } = useServices();
    // console.log(services);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading services</div>;


  // const services = [
  //   {
  //     id: 1,
  //     name: 'House Cleaning',
  //     icon: <CleaningServices sx={{ fontSize: 40, color: '#2196f3' }} />,
  //     description: 'Professional cleaning services for your home',
  //     rating: 4.8,
  //   },
  //   {
  //     id: 2,
  //     name: 'Plumbing',
  //     icon: <Plumbing sx={{ fontSize: 40, color: '#2196f3' }} />,
  //     description: 'Fix leaks, installations, and plumbing issues',
  //     rating: 4.9,
  //   },
  //   {
  //     id: 3,
  //     name: 'Electrical',
  //     icon: <ElectricalServices sx={{ fontSize: 40, color: '#2196f3' }} />,
  //     description: 'Electrical repairs and installations',
  //     rating: 4.7,
  //   },
  //   {
  //     id: 4,
  //     name: 'Carpentry',
  //     icon: <CarpenterIcon sx={{ fontSize: 40, color: '#2196f3' }} />,
  //     description: 'Custom woodwork and furniture repair',
  //     rating: 4.6,
  //   },
  //   {
  //     id: 5,
  //     name: 'Gardening',
  //     icon: <YardIcon sx={{ fontSize: 40, color: '#2196f3' }} />,
  //     description: 'Landscaping and garden maintenance',
  //     rating: 4.5,
  //   },
  //   {
  //     id: 6,
  //     name: 'General Repair',
  //     icon: <HomeRepairService sx={{ fontSize: 40, color: '#2196f3' }} />,
  //     description: 'Various home repair services',
  //     rating: 4.8,
  //   },
  // ];

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      comment: 'Excellent service! The team was professional and completed the work quickly.',
      rating: 5,
      service: 'Plumbing',
    },
    {
      id: 2,
      name: 'Mike Chen',
      comment: 'Great quality work at reasonable prices. Will definitely use again!',
      rating: 4,
      service: 'Electrical',
    },
    {
      id: 3,
      name: 'Emily Davis',
      comment: 'Very reliable and punctual. The cleaning service was thorough.',
      rating: 5,
      service: 'Cleaning',
    },
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Head>
        <title>HomePro Services | Professional Home Services</title>
        <meta name="description" content="Professional home services including cleaning, plumbing, electrical, and more" />
      </Head>

      {/* Navigation */}
      <AppBar 
        position="static" 
        sx={{ 
          backgroundColor: 'white', 
          color: 'black', 
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          padding: '0 20px'
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 'bold', 
              color: '#2196f3',
              fontSize: { xs: '1.5rem', md: '2rem' }
            }}
          >
            HomePro
          </Typography>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
            <div style={{ display: { xs: 'none', md: 'flex' }, gap: '30px' }}>
              <Button color="inherit" sx={{ color: 'black', fontWeight: '600' }}>Home</Button>
              <Button color="inherit" sx={{ color: 'black', fontWeight: '600' }}>Services</Button>
              <Button color="inherit" sx={{ color: 'black', fontWeight: '600' }}>About</Button>
              <Button color="inherit" sx={{ color: 'black', fontWeight: '600' }}>Contact</Button>
            </div>
            <Button 
              variant="contained" 
              sx={{ 
                backgroundColor: '#2196f3',
                '&:hover': { backgroundColor: '#1976d2' },
                borderRadius: '25px',
                padding: '8px 24px',
                fontWeight: '600'
              }}
            >
              Book Now
            </Button>
            <IconButton 
              sx={{ display: { md: 'none' } }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <MenuIcon />
            </IconButton>
          </div>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #2196f3 0%, #21cbf3 100%)',
        color: 'white',
        padding: '100px 20px',
        textAlign: 'center'
      }}>
        <Container maxWidth="md">
          <Typography 
            variant="h2" 
            sx={{ 
              fontWeight: 'bold', 
              marginBottom: '20px',
              fontSize: { xs: '2.5rem', md: '3.5rem' }
            }}
          >
            Professional Home Services
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ 
              marginBottom: '40px',
              opacity: 0.9,
              fontSize: { xs: '1.2rem', md: '1.5rem' }
            }}
          >
            Quality services for your home. Trusted professionals, guaranteed satisfaction.
          </Typography>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button 
              variant="contained" 
              sx={{ 
                backgroundColor: 'white', 
                color: '#2196f3',
                padding: '12px 32px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                borderRadius: '30px',
                '&:hover': { backgroundColor: '#f5f5f5' }
              }}
            >
              Get Started
            </Button>
            <Button 
              variant="outlined" 
              sx={{ 
                borderColor: 'white', 
                color: 'white',
                padding: '12px 32px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                borderRadius: '30px',
                '&:hover': { borderColor: 'white', backgroundColor: 'rgba(255,255,255,0.1)' }
              }}
            >
              Learn More
            </Button>
          </div>
        </Container>
      </div>

      {/* Services Section */}
      <Container sx={{ padding: '80px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <Typography 
            variant="h3" 
            sx={{ 
              fontWeight: 'bold', 
              marginBottom: '20px',
              color: '#333'
            }}
          >
            Our Services
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              color: '#666', 
              maxWidth: '600px', 
              margin: '0 auto',
              lineHeight: '1.6'
            }}
          >
            We offer a wide range of professional home services to keep your space in perfect condition
          </Typography>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center' }}>
          {services?.map((service: any) => (
            <Card
              key={service._id}
              sx={{
                width: { xs: '100%', sm: 'calc(50% - 30px)', md: 'calc(33.333% - 30px)' },
                maxWidth: '350px',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 10px 30px rgba(0,0,0,0.15)' },
              }}
            >
              <CardContent sx={{ padding: '30px', textAlign: 'center' }}>
                <div style={{ marginBottom: '20px' }}>
                  {iconMap[service.name] || <CleaningServicesIcon sx={{ fontSize: 40, color: '#2196f3' }} />}
                </div>
                <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '15px', color: '#333' }}>
                  {service.name}
                </Typography>
                <Typography sx={{ color: '#666', marginBottom: '20px', lineHeight: '1.5' }}>
                  {service.description}
                </Typography>
                <Typography sx={{ fontWeight: 'bold', marginBottom: '10px' }}>₹{service.price}</Typography>
                <Typography sx={{ color: '#666', marginBottom: '20px' }}>{service.estimatedDuration}</Typography>
                <Link href={`/book/${service._id}`} passHref>
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: '#2196f3',
                      '&:hover': { backgroundColor: '#1976d2' },
                      borderRadius: '25px',
                      padding: '8px 24px',
                      fontWeight: '600',
                    }}
                  >
                    Book Now
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>

      {/* Testimonials Section */}
      <div style={{ backgroundColor: '#f0f7ff', padding: '80px 20px' }}>
        <Container>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <Typography 
              variant="h3" 
              sx={{ 
                fontWeight: 'bold', 
                marginBottom: '20px',
                color: '#333'
              }}
            >
              What Our Customers Say
            </Typography>
            <Typography 
              variant="h6" 
              sx={{ 
                color: '#666', 
                maxWidth: '600px', 
                margin: '0 auto',
                lineHeight: '1.6'
              }}
            >
              Don't just take our word for it - hear from our satisfied customers
            </Typography>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center' }}>
            {testimonials.map((testimonial) => (
              <Paper 
                key={testimonial.id}
                sx={{ 
                  width: { xs: '100%', md: 'calc(33.333% - 30px)' },
                  maxWidth: '400px',
                  padding: '30px',
                  borderRadius: '15px',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                  <Avatar sx={{ backgroundColor: '#2196f3', marginRight: '15px' }}>
                    {testimonial.name.charAt(0)}
                  </Avatar>
                  <div>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      {testimonial.name}
                    </Typography>
                    <Chip 
                      label={testimonial.service} 
                      size="small" 
                      sx={{ backgroundColor: '#e3f2fd', color: '#2196f3' }}
                    />
                  </div>
                </div>
                <Rating value={testimonial.rating} readOnly sx={{ marginBottom: '15px' }} />
                <Typography sx={{ color: '#666', fontStyle: 'italic', lineHeight: '1.6' }}>
                  "{testimonial.comment}"
                </Typography>
              </Paper>
            ))}
          </div>
        </Container>
      </div>

      {/* Contact Section */}
      <Container sx={{ padding: '80px 20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '50px', alignItems: 'center' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <Typography 
              variant="h3" 
              sx={{ 
                fontWeight: 'bold', 
                marginBottom: '30px',
                color: '#333'
              }}
            >
              Get In Touch
            </Typography>
            <Typography 
              sx={{ 
                color: '#666', 
                marginBottom: '30px',
                lineHeight: '1.6',
                fontSize: '1.1rem'
              }}
            >
              Ready to book a service or have questions? Contact us today and we'll get back to you promptly.
            </Typography>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <Phone sx={{ color: '#2196f3' }} />
                <Typography sx={{ fontSize: '1.1rem' }}>+1 (555) 123-4567</Typography>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <Email sx={{ color: '#2196f3' }} />
                <Typography sx={{ fontSize: '1.1rem' }}>hello@homepro.com</Typography>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <LocationOn sx={{ color: '#2196f3' }} />
                <Typography sx={{ fontSize: '1.1rem' }}>123 Service St, City, State 12345</Typography>
              </div>
            </div>
          </div>

          <Paper 
            sx={{ 
              flex: '1', 
              minWidth: '300px',
              padding: '40px',
              borderRadius: '15px',
              boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '30px' }}>
              Send us a Message
            </Typography>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <TextField label="Full Name" variant="outlined" fullWidth />
              <TextField label="Email Address" variant="outlined" fullWidth />
              <TextField label="Phone Number" variant="outlined" fullWidth />
              <TextField 
                label="Message" 
                variant="outlined" 
                fullWidth 
                multiline 
                rows={4}
              />
              <Button 
                variant="contained" 
                sx={{ 
                  backgroundColor: '#2196f3',
                  padding: '12px',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  '&:hover': { backgroundColor: '#1976d2' }
                }}
              >
                Send Message
              </Button>
            </div>
          </Paper>
        </div>
      </Container>
    </div>
  );
};

export default HomeServicePage;