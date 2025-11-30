// components/Header.tsx
"use client";

import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
  useScrollTrigger,
  Container,
  MenuItem,
  Menu
} from "@mui/material";
import { Menu as MenuIcon, Close as CloseIcon } from "@mui/icons-material";
import Link from "next/link";
import { useLogout } from "@/customHooks/auth.query.hooks";
import { useCookies } from "react-cookie";
import { useRouter } from "next/router";

const Header: React.FC = () => {
  // -------- hooks must ALWAYS run ----------
  const router = useRouter();
  const logoutMutation = useLogout();
  const [, , removeCookie] = useCookies(["refreshToken"]);

  const [mounted, setMounted] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [staffAnchor, setStaffAnchor] = useState(null);

  // scroll trigger hook
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100
  });

  // -------- effect for mount ----------
  useEffect(() => {
    setMounted(true);

    const checkLogin = () => {
      const token = localStorage.getItem("accessToken");
      setLoggedIn(!!token);
    };

    checkLogin();

    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  // -------- logout handler ----------
  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();

      removeCookie("refreshToken", { path: "/" });
      localStorage.removeItem("accessToken");
      localStorage.removeItem("userId");

      window.dispatchEvent(new Event("storage"));
      router.push("/auth/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // -------- handlers ----------
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const openMenu = (e: any) => setMenuAnchor(e.currentTarget);
  const openStaffMenu = (e: any) => setStaffAnchor(e.currentTarget);
  const closeMenu = () => {
    setMenuAnchor(null);
    setStaffAnchor(null);
  };

  const navigationItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" }
  ];

  // ----------------------------------------
  // IMPORTANT FIX: we NEVER return early
  // Instead: if not mounted → render empty skeleton
  // ----------------------------------------
  if (!mounted) {
    return (
      <AppBar position="fixed">
        <Toolbar>
          <Typography sx={{ flexGrow: 1 }}>Loading...</Typography>
        </Toolbar>
      </AppBar>
    );
  }

  // drawer for mobile
  const drawer = (
    <Box sx={{ width: 250 }}>
      <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1 }}>
        <IconButton onClick={toggleMobileMenu}>
          <CloseIcon />
        </IconButton>
      </Box>

      <List>
        {navigationItems.map(item => (
          <ListItem
            key={item.label}
            component="a"
            href={item.href}
            onClick={toggleMobileMenu}
          >
            <ListItemText primary={item.label} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  // ----------------------------------------
  // MAIN RETURN (hooks already executed above)
  // ----------------------------------------
  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: trigger
          ? "rgba(25, 118, 210, 0.95)"
          : "primary.main",
        backdropFilter: trigger ? "blur(20px)" : "none",
        transition: "all 0.3s ease"
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: "space-between" }}>

          {/* Logo */}
          <Typography
            variant="h6"
            component={Link}
            href="/"
            sx={{ textDecoration: "none", color: "white", fontWeight: "bold" }}
          >
            Your Logo
          </Typography>

          {/* Desktop Navigation */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
            {navigationItems.map(item => (
              <Button key={item.label} href={item.href} sx={{ color: "white" }}>
                {item.label}
              </Button>
            ))}
          </Box>

          {/* Dashboard Button */}
          {loggedIn && (
            <Button
              href="/user/user-dashboard"
              sx={{ color: "white", fontWeight: "500" }}
            >
              User Dashboard
            </Button>
          )}

          {/* Auth Buttons */}
          {loggedIn ? (
            <Button
              variant="contained"
              color="error"
              onClick={handleLogout}
              sx={{ borderRadius: 2 }}
            >
              Logout
            </Button>
          ) : (
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Button
                variant="contained"
                color="secondary"
                onClick={openMenu}
                sx={{ borderRadius: 2 }}
              >
                Get Started
              </Button>

              <Menu anchorEl={menuAnchor} open={!!menuAnchor} onClose={closeMenu}>
                <MenuItem component={Link} href="/auth/login" onClick={closeMenu}>
                  User Login
                </MenuItem>
                <MenuItem onClick={openStaffMenu}>Staff Login</MenuItem>

                <Menu
                  anchorEl={staffAnchor}
                  open={!!staffAnchor}
                  onClose={closeMenu}
                >
                  <MenuItem href="http://localhost:8000/auth/admin-login" target="_blank">
                    Admin Login
                  </MenuItem>
                  {/* <MenuItem href="http://localhost:8000/manager/login" target="_blank">
                    Manager Login
                  </MenuItem> */}
                  <MenuItem href="http://localhost:8000/auth/technician-login" target="_blank">
                    Technician Login
                  </MenuItem>
                </Menu>
              </Menu>
            </Box>
          )}

          {/* Mobile Menu Button */}
          <IconButton
            color="inherit"
            onClick={toggleMobileMenu}
            sx={{ display: { md: "none" } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={mobileMenuOpen} onClose={toggleMobileMenu}>
        {drawer}
      </Drawer>
    </AppBar>
  );
};

export default Header;
