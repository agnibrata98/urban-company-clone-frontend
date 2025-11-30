// components/Footer.tsx
'use client';

import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
  Fab,
  Button,
} from '@mui/material';
import {
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  Instagram as InstagramIcon,
  LinkedIn as LinkedInIcon,
  WhatsApp,
  Facebook,
  Twitter,
  Instagram,
  Phone,
  Email,
  Chat
} from '@mui/icons-material';
import { useRouter } from 'next/router';

const Footer: React.FC = () => {
  const router = useRouter();
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Blog', href: '/blog' },
        { label: 'Press', href: '/press' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', href: '/docs' },
        { label: 'Help Center', href: '/help' },
        { label: 'Community', href: '/community' },
        { label: 'Partners', href: '/partners' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Cookie Policy', href: '/cookies' },
      ],
    },
  ];

  const socialLinks = [
    { icon: <FacebookIcon />, href: '#', label: 'Facebook' },
    { icon: <TwitterIcon />, href: '#', label: 'Twitter' },
    { icon: <InstagramIcon />, href: '#', label: 'Instagram' },
    { icon: <LinkedInIcon />, href: '#', label: 'LinkedIn' },
  ];

  return (
    <>
    {/* Footer */}
          <div style={{ backgroundColor: '#1b5e20', color: 'white', padding: '50px 0' }}>
            <Container maxWidth="lg">
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                gap: '40px' 
              }}>
                <div>
                  <Typography variant="h5" component="div" style={{ fontWeight: 'bold', marginBottom: '20px' }}>
                    HomeServe
                  </Typography>
                  <Typography variant="body2" style={{ marginBottom: '20px', opacity: 0.8 }}>
                    Your trusted partner for all home services. We connect you with verified professionals for quality service every time.
                  </Typography>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <Facebook style={{ cursor: 'pointer', opacity: 0.8 }} />
                    <Twitter style={{ cursor: 'pointer', opacity: 0.8 }} />
                    <Instagram style={{ cursor: 'pointer', opacity: 0.8 }} />
                  </div>
                </div>
                
                <div>
                  <Typography variant="h6" style={{ fontWeight: 'bold', marginBottom: '20px' }}>Services</Typography>
                  <Typography variant="body2" style={{ marginBottom: '10px', cursor: 'pointer', opacity: 0.8 }}>Cleaning</Typography>
                  <Typography variant="body2" style={{ marginBottom: '10px', cursor: 'pointer', opacity: 0.8 }}>Plumbing</Typography>
                  <Typography variant="body2" style={{ marginBottom: '10px', cursor: 'pointer', opacity: 0.8 }}>Electrical</Typography>
                  <Typography variant="body2" style={{ marginBottom: '10px', cursor: 'pointer', opacity: 0.8 }}>Painting</Typography>
                </div>
                
                <div>
                  <Typography variant="h6" style={{ fontWeight: 'bold', marginBottom: '20px' }}>Company</Typography>
                  <Typography variant="body2" style={{ marginBottom: '10px', cursor: 'pointer', opacity: 0.8 }}>About Us</Typography>
                  <Typography variant="body2" style={{ marginBottom: '10px', cursor: 'pointer', opacity: 0.8 }}>Careers</Typography>
                  <Typography variant="body2" style={{ marginBottom: '10px', cursor: 'pointer', opacity: 0.8 }}>Blog</Typography>
                  <Typography variant="body2" style={{ marginBottom: '10px', cursor: 'pointer', opacity: 0.8 }}>Contact</Typography>
                </div>
                
                <div>
                  <Typography variant="h6" style={{ fontWeight: 'bold', marginBottom: '20px' }}>Contact Info</Typography>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                    <Phone style={{ marginRight: '10px', opacity: 0.8 }} />
                    <Typography variant="body2">+1 (555) 123-4567</Typography>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                    <Email style={{ marginRight: '10px', opacity: 0.8 }} />
                    <Typography variant="body2">support@homeserve.com</Typography>
                  </div>
                  <Button 
                    variant="outlined" 
                    style={{ 
                      borderColor: 'white', 
                      color: 'white',
                      marginTop: '10px'
                    }}
                  >
                    Contact Support
                  </Button>
                </div>
              </div>
              
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', marginTop: '40px', paddingTop: '20px', textAlign: 'center' }}>
                <Typography variant="body2" style={{ opacity: 0.7 }}>
                  © 2024 HomeServe. All rights reserved.
                </Typography>
              </div>
            </Container>
          </div>
    
          {/* WhatsApp Floating Button */}
          <Fab 
          onClick={()=>router.push('/chat')}
            style={{
              position: 'fixed',
              bottom: '20px',
              right: '20px',
              backgroundColor: '#25D366',
              color: 'white'
            }}
            size="large"
          >
            <Chat />
          </Fab>
          </>
  );
};

export default Footer;
