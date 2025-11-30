import React from 'react';
import { 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Button,
  Avatar,
  Divider
} from '@mui/material';
import { 
  Build, 
  Support, 
  Security, 
  Speed, 
  Phone, 
  Email, 
  LocationOn,
  Star,
  CheckCircle
} from '@mui/icons-material';

const AboutPage = () => {
  // Inline styles with proper TypeScript types
  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '60px 0'
    } as const,
    contentWrapper: {
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center'
    } as const,
    header: {
      textAlign: 'center' as const,
      marginBottom: '60px',
      color: 'white'
    } as const,
    title: {
      fontWeight: 'bold',
      marginBottom: '20px',
      fontSize: '3.5rem',
      background: 'linear-gradient(45deg, #ffffff, #e0e7ff)',
      backgroundClip: 'text',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    } as const,
    subtitle: {
      fontSize: '1.3rem',
      opacity: 0.9,
      maxWidth: '700px',
      margin: '0 auto',
      lineHeight: 1.6
    } as const,
    featuresContainer: {
      display: 'flex',
      flexDirection: 'row' as const,
      flexWrap: 'wrap' as const,
      justifyContent: 'center',
      gap: '30px',
      marginBottom: '80px',
      width: '100%'
    } as const,
    featureCard: {
      width: '300px',
      height: '280px',
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '25px',
      padding: '30px',
      textAlign: 'center' as const,
      transition: 'all 0.4s ease',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(10px)',
      cursor: 'pointer'
    } as const,
    avatar: {
      width: '70px',
      height: '70px',
      margin: '0 auto 20px',
      background: 'linear-gradient(45deg, #667eea, #764ba2)',
      boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)'
    } as const,
    statsContainer: {
      display: 'flex',
      flexDirection: 'row' as const,
      flexWrap: 'wrap' as const,
      justifyContent: 'space-around',
      background: 'rgba(255, 255, 255, 0.15)',
      borderRadius: '25px',
      padding: '50px 40px',
      marginBottom: '80px',
      width: '100%',
      maxWidth: '1000px',
      backdropFilter: 'blur(15px)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    } as const,
    statItem: {
      textAlign: 'center' as const,
      color: 'white',
      padding: '20px',
      minWidth: '150px'
    } as const,
    statNumber: {
      fontSize: '3rem',
      fontWeight: 'bold',
      marginBottom: '10px',
      textShadow: '0 4px 8px rgba(0,0,0,0.2)'
    } as const,
    statLabel: {
      fontSize: '1.1rem',
      opacity: 0.9,
      fontWeight: '500'
    } as const,
    missionSection: {
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '25px',
      padding: '50px',
      marginBottom: '60px',
      width: '100%',
      maxWidth: '1000px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
    } as const,
    sectionTitle: {
      textAlign: 'center' as const,
      marginBottom: '40px',
      color: '#2d3748',
      fontWeight: 'bold',
      fontSize: '2.5rem'
    } as const,
    contactInfo: {
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      gap: '25px',
      marginTop: '50px',
      marginBottom: '40px'
    } as const,
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      color: 'white',
      fontSize: '1.2rem',
      padding: '12px 24px',
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '50px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    } as const,
    ctaButton: {
      background: 'linear-gradient(45deg, #FF6B6B, #FF8E53)',
      color: 'white',
      padding: '16px 40px',
      borderRadius: '50px',
      fontSize: '1.2rem',
      fontWeight: 'bold',
      marginTop: '20px',
      boxShadow: '0 8px 25px rgba(255, 107, 107, 0.3)',
      transition: 'all 0.3s ease',
      textTransform: 'none' as const
    } as const,
    bulletPoint: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '12px'
    } as const,
    bulletIcon: {
      color: '#667eea',
      fontSize: '1.5rem'
    } as const,
    featureCardHover: {
      transform: 'translateY(-15px)',
      boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
      background: 'rgba(255, 255, 255, 1)'
    } as const
  };

  const features = [
    {
      icon: <Build />,
      title: 'Expert Technicians',
      description: 'Our certified professionals deliver top-quality service with years of experience and continuous training.'
    },
    {
      icon: <Speed />,
      title: 'Fast Response',
      description: 'Quick service response times with average 2-hour response guarantee for urgent cases.'
    },
    {
      icon: <Security />,
      title: 'Secure & Reliable',
      description: 'Your safety and privacy are our top priorities with encrypted data and verified professionals.'
    },
    {
      icon: <Support />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support team ready to address your needs anytime, anywhere.'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '1K+', label: 'Expert Technicians' },
    { number: '99%', label: 'Satisfaction Rate' },
    { number: '15+', label: 'Years Experience' }
  ];

  const [hoveredCard, setHoveredCard] = React.useState<number | null>(null);

  return (
    <div style={styles.container}>
      <Container maxWidth="lg">
        <div style={styles.contentWrapper}>
          {/* Header Section */}
          <div style={styles.header}>
            <Typography variant="h1" style={styles.title}>
              About Our Service
            </Typography>
            <Typography variant="h6" style={styles.subtitle}>
              We are dedicated to providing exceptional service solutions with cutting-edge 
              technology and a customer-first approach. Trusted by thousands for over 15 years.
            </Typography>
          </div>

          {/* Features Section */}
          <div style={styles.featuresContainer}>
            {features.map((feature, index) => (
              <Card 
                key={index} 
                style={{
                  ...styles.featureCard,
                  ...(hoveredCard === index ? styles.featureCardHover : {})
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <CardContent>
                  <Avatar style={styles.avatar}>
                    {feature.icon}
                  </Avatar>
                  <Typography 
                    variant="h5" 
                    gutterBottom 
                    style={{ 
                      fontWeight: 'bold', 
                      color: '#2d3748',
                      marginBottom: '15px'
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography 
                    variant="body1" 
                    style={{ 
                      color: '#4a5568', 
                      lineHeight: 1.7,
                      fontSize: '1rem'
                    }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats Section */}
          <div style={styles.statsContainer}>
            {stats.map((stat, index) => (
              <div key={index} style={styles.statItem}>
                <div style={styles.statNumber}>{stat.number}</div>
                <div style={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Mission Section */}
          <div style={styles.missionSection}>
            <Typography variant="h3" style={styles.sectionTitle}>
              Our Mission & Vision
            </Typography>
            <Typography 
              variant="body1" 
              style={{ 
                textAlign: 'center', 
                lineHeight: 1.8, 
                color: '#4a5568', 
                fontSize: '1.2rem',
                marginBottom: '40px'
              }}
            >
              We believe in delivering unparalleled service excellence through innovation, 
              reliability, and a deep commitment to customer satisfaction. Our vision is to 
              revolutionize the service industry by setting new standards for quality, 
              transparency, and customer care.
            </Typography>
            
            <Divider style={{ margin: '40px 0', background: 'rgba(0,0,0,0.1)' }} />
            
            <Typography 
              variant="h4" 
              style={{ 
                textAlign: 'center', 
                marginBottom: '30px', 
                color: '#2d3748',
                fontWeight: 'bold'
              }}
            >
              Why Choose Us?
            </Typography>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px', margin: '0 auto' }}>
              {[
                'Certified and background-verified technicians',
                'Same-day service availability with quick response',
                'Competitive and transparent pricing with no hidden fees',
                'Quality guaranteed workmanship with 1-year warranty',
                'Emergency 24/7 support services for urgent needs',
                'Regular maintenance programs and preventive care',
                'Eco-friendly practices and sustainable solutions',
                'Digital tracking and real-time service updates'
              ].map((item, index) => (
                <div key={index} style={styles.bulletPoint}>
                  <CheckCircle style={styles.bulletIcon} />
                  <Typography 
                    variant="body1" 
                    style={{ 
                      color: '#4a5568', 
                      fontSize: '1.1rem',
                      fontWeight: '500'
                    }}
                  >
                    {item}
                  </Typography>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div style={styles.contactInfo}>
            <Typography 
              variant="h4" 
              style={{ 
                color: 'white', 
                marginBottom: '30px', 
                textAlign: 'center',
                fontWeight: 'bold'
              }}
            >
              Get in Touch With Us
            </Typography>
            <div style={styles.contactItem}>
              <Phone style={{ fontSize: '1.5rem' }} />
              <span>+1 (555) 123-4567</span>
            </div>
            <div style={styles.contactItem}>
              <Email style={{ fontSize: '1.5rem' }} />
              <span>support@serviceapp.com</span>
            </div>
            <div style={styles.contactItem}>
              <LocationOn style={{ fontSize: '1.5rem' }} />
              <span>123 Service Street, Tech City, TC 12345</span>
            </div>
          </div>

          {/* CTA Button */}
          <Button 
            variant="contained" 
            style={styles.ctaButton}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(255, 107, 107, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 107, 107, 0.3)';
            }}
          >
            <Star style={{ marginRight: '8px' }} />
            Get Started Today
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default AboutPage;