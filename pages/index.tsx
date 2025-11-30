import React, { useState } from 'react';
import Head from 'next/head';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Card,
  CardContent,
  CardMedia,
  Box,
  IconButton,
  TextField,
  InputAdornment,
  Rating,
  Chip,
  Fab,
} from '@mui/material';
import {
  Search,
  LocationOn,
  Person,
  ShoppingCart,
  Phone,
  Email,
  Facebook,
  Twitter,
  Instagram,
  ArrowBack,
  ArrowForward,
  WhatsApp,
} from '@mui/icons-material';
import { useBrowseCategories } from '@/customHooks/cms.query.hooks';
import { useRouter } from 'next/router';

const HomePage = () => {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);

  const { data: allCategoriesData, isLoading: isAllCategoriesPending, isError: isAllCategoriesError } = useBrowseCategories();

  if (isAllCategoriesPending) return <h3>Loading...</h3>;
  if (isAllCategoriesError) return <h3>Failed to load categories</h3>;

  console.log(allCategoriesData);

  // Sample data for the slider
  const sliderItems = [
    {
      id: 1,
      title: "Professional Home Cleaning",
      description: "Get your home sparkling clean with our expert cleaning services",
      image: "https://images.pexels.com/photos/4108712/pexels-photo-4108712.jpeg",
      buttonText: "Book Now"
    },
    {
      id: 2,
      title: "Expert Plumbing Services",
      description: "24/7 emergency plumbing services for all your needs",
      image: "https://images.pexels.com/photos/7639880/pexels-photo-7639880.jpeg",
      buttonText: "Find Plumbers"
    },
    {
      id: 3,
      title: "Electrical Repairs",
      description: "Certified electricians for all your electrical needs",
      image: "https://images.pexels.com/photos/5726706/pexels-photo-5726706.jpeg",
      buttonText: "Hire Electrician"
    }
  ];

  // Sample popular services
  const popularServices = [
    {
      id: 1,
      name: "Deep Home Cleaning",
      category: "Cleaning",
      price: "$120",
      rating: 4.8,
      reviews: 124,
      image: "https://images.pexels.com/photos/4107278/pexels-photo-4107278.jpeg"
    },
    {
      id: 2,
      name: "Emergency Plumbing",
      category: "Plumbing",
      price: "$90",
      rating: 4.9,
      reviews: 89,
      image: "https://images.pexels.com/photos/5748813/pexels-photo-5748813.jpeg"
    },
    {
      id: 3,
      name: "Electrical Wiring",
      category: "Electrical",
      price: "$150",
      rating: 4.7,
      reviews: 67,
      image: "https://images.pexels.com/photos/3825582/pexels-photo-3825582.jpeg"
    },
    {
      id: 4,
      name: "Wall Painting",
      category: "Painting",
      price: "$200",
      rating: 4.6,
      reviews: 93,
      image: "https://images.pexels.com/photos/2210277/pexels-photo-2210277.jpeg"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === sliderItems.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? sliderItems.length - 1 : prev - 1));
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Head>
        <title>HomeServe - Your Trusted Home Service Partner</title>
        <meta name="description" content="Find trusted home service professionals for all your needs" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header */}
      <AppBar 
        position="static" 
        style={{ 
          backgroundColor: '#fff', 
          color: '#333',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}
      >
        <Container maxWidth="lg">
          <Toolbar style={{ padding: '8px 0' }}>
            <Typography 
              variant="h4" 
              component="div" 
              style={{ 
                flexGrow: 1, 
                fontWeight: 'bold',
                color: '#2e7d32',
                fontSize: '28px'
              }}
            >
              HomeServe
            </Typography>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <Button color="inherit" style={{ color: '#333', fontWeight: '600' }}>Home</Button>
              <Button color="inherit" style={{ color: '#333', fontWeight: '600' }}>Services</Button>
              <Button color="inherit" style={{ color: '#333', fontWeight: '600' }}>How It Works</Button>
              <Button color="inherit" style={{ color: '#333', fontWeight: '600' }}>About Us</Button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '20px' }}>
              <IconButton color="inherit">
                <Person />
              </IconButton>
              <IconButton color="inherit">
                <ShoppingCart />
              </IconButton>
              <Button 
                variant="contained" 
                style={{ 
                  backgroundColor: '#2e7d32',
                  color: 'white',
                  fontWeight: '600',
                  padding: '8px 20px',
                  borderRadius: '25px'
                }}
              >
                Login
              </Button>
            </div>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Slider */}
      <div style={{ position: 'relative', overflow: 'hidden', marginTop: '10px' }}>
        <div 
          style={{
            display: 'flex',
            transition: 'transform 0.5s ease-in-out',
            transform: `translateX(-${currentSlide * 100}%)`,
            height: '400px'
          }}
        >
          {sliderItems.map((item, index) => (
            <div
              key={item.id}
              style={{
                minWidth: '100%',
                height: '400px',
                background: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${item.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textAlign: 'center'
              }}
            >
              <Container maxWidth="lg">
                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                  <Typography 
                    variant="h2" 
                    component="h1" 
                    style={{ 
                      fontWeight: 'bold', 
                      marginBottom: '20px',
                      fontSize: '3rem'
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography 
                    variant="h6" 
                    style={{ 
                      marginBottom: '30px',
                      opacity: 0.9
                    }}
                  >
                    {item.description}
                  </Typography>
                  <Button 
                    variant="contained" 
                    size="large"
                    style={{
                      backgroundColor: '#2e7d32',
                      color: 'white',
                      padding: '12px 40px',
                      fontSize: '18px',
                      borderRadius: '30px',
                      fontWeight: 'bold'
                    }}
                  >
                    {item.buttonText}
                  </Button>
                </div>
              </Container>
            </div>
          ))}
        </div>

        {/* Slider Controls */}
        <IconButton
          onClick={prevSlide}
          style={{
            position: 'absolute',
            left: '20px',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(255,255,255,0.8)',
            color: '#333'
          }}
        >
          <ArrowBack />
        </IconButton>
        <IconButton
          onClick={nextSlide}
          style={{
            position: 'absolute',
            right: '20px',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(255,255,255,0.8)',
            color: '#333'
          }}
        >
          <ArrowForward />
        </IconButton>

        {/* Slider Dots */}
        <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '10px' }}>
          {sliderItems.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrentSlide(index)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: index === currentSlide ? '#2e7d32' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: 'background-color 0.3s'
              }}
            />
          ))}
        </div>
      </div>

      {/* Search Section */}
      <Container maxWidth="lg" style={{ marginTop: '-50px', position: 'relative', zIndex: 2 }}>
        <Card style={{ borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
          <CardContent style={{ padding: '30px' }}>
            <Typography variant="h5" component="h2" style={{ marginBottom: '20px', textAlign: 'center', fontWeight: 'bold' }}>
              Find Trusted Home Service Professionals
            </Typography>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <div style={{ flex: '1 1 300px' }}>
                <TextField
                  fullWidth
                  placeholder="What service do you need?"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search style={{ color: '#2e7d32' }} />
                      </InputAdornment>
                    ),
                  }}
                  style={{ backgroundColor: 'white' }}
                />
              </div>
              <div style={{ flex: '1 1 300px' }}>
                <TextField
                  fullWidth
                  placeholder="Enter your location"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOn style={{ color: '#2e7d32' }} />
                      </InputAdornment>
                    ),
                  }}
                  style={{ backgroundColor: 'white' }}
                />
              </div>
              <div style={{ flex: '0 1 150px' }}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  style={{
                    backgroundColor: '#2e7d32',
                    color: 'white',
                    padding: '12px',
                    fontWeight: 'bold',
                    borderRadius: '10px'
                  }}
                >
                  Search
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </Container>

      {/* Categories Section */}
      <Container
        maxWidth="lg"
        style={{ marginTop: "80px", marginBottom: "80px" }}
      >
        <Typography
          variant="h3"
          component="h2"
          style={{
            textAlign: "center",
            marginBottom: "50px",
            fontWeight: "bold",
            color: "#333",
          }}
        >
          Browse by Category
        </Typography>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "24px",
          }}
        >
          {allCategoriesData?.data?.map((category) => (
            <Card
              key={category._id}
              onClick={() => router.push(`/category/${category._id}`)}
              style={{
                textAlign: "center",
                padding: "30px 20px",
                borderRadius: "15px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                border: "2px solid transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.borderColor = "#2e7d32";
                e.currentTarget.style.boxShadow =
                  "0 10px 25px rgba(46, 125, 50, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "transparent";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <CardContent>
                <img
                  src={category.icon}
                  alt={category.name}
                  style={{
                    width: "70px",
                    height: "70px",
                    marginBottom: "15px",
                    objectFit: "contain",
                  }}
                />

                <Typography
                  variant="h6"
                  component="h3"
                  style={{ fontWeight: "bold", marginBottom: "10px" }}
                >
                  {category.name}
                </Typography>

                <Typography variant="body2" color="textSecondary">
                  {category.subcategories.length} Services
                </Typography>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>


      {/* Popular Services Section */}
      <div style={{ backgroundColor: '#f1f8e9', padding: '80px 0' }}>
        <Container maxWidth="lg">
          <Typography 
            variant="h3" 
            component="h2" 
            style={{ 
              textAlign: 'center', 
              marginBottom: '50px',
              fontWeight: 'bold',
              color: '#333'
            }}
          >
            Popular Services
          </Typography>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '32px' 
          }}>
            {popularServices.map((service) => (
              <Card 
                key={service.id}
                style={{ 
                  borderRadius: '15px',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={service.image}
                  alt={service.name}
                />
                <CardContent style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                    <Typography variant="h6" component="h3" style={{ fontWeight: 'bold', flex: 1 }}>
                      {service.name}
                    </Typography>
                    <Typography variant="h6" style={{ color: '#2e7d32', fontWeight: 'bold' }}>
                      {service.price}
                    </Typography>
                  </div>
                  
                  <Chip 
                    label={service.category} 
                    size="small" 
                    style={{ 
                      backgroundColor: '#e8f5e8', 
                      color: '#2e7d32',
                      marginBottom: '15px'
                    }} 
                  />
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Rating value={service.rating} readOnly size="small" />
                    <Typography variant="body2" color="textSecondary">
                      ({service.reviews} reviews)
                    </Typography>
                  </div>
                  
                  <Button 
                    fullWidth 
                    variant="outlined"
                    style={{
                      marginTop: '15px',
                      borderColor: '#2e7d32',
                      color: '#2e7d32',
                      fontWeight: 'bold'
                    }}
                  >
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </div>

      {/* How It Works Section */}
      <Container maxWidth="lg" style={{ marginTop: '80px', marginBottom: '80px' }}>
        <Typography 
          variant="h3" 
          component="h2" 
          style={{ 
            textAlign: 'center', 
            marginBottom: '50px',
            fontWeight: 'bold',
            color: '#333'
          }}
        >
          How It Works
        </Typography>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '32px' 
        }}>
          {[
            { step: 1, title: 'Choose Service', description: 'Select from 100+ home services', icon: '📱' },
            { step: 2, title: 'Book Professional', description: 'Pick a time that works for you', icon: '📅' },
            { step: 3, title: 'Get It Done', description: 'Relax while experts handle the job', icon: '✅' },
            { step: 4, title: 'Pay Securely', description: 'Safe and secure payment options', icon: '💳' }
          ].map((item) => (
            <div key={item.step} style={{ textAlign: 'center', padding: '30px 20px' }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: '#e8f5e8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                fontSize: '2rem'
              }}>
                {item.icon}
              </div>
              <Typography variant="h5" component="h3" style={{ fontWeight: 'bold', marginBottom: '15px' }}>
                {item.title}
              </Typography>
              <Typography variant="body1" color="textSecondary">
                {item.description}
              </Typography>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default HomePage;