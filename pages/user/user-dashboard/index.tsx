// // pages/dashboard.tsx
// import { useState } from 'react';
// import {
//   Drawer,
//   AppBar,
//   Toolbar,
//   Typography,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   Box,
//   Card,
//   CardContent,
//   Avatar,
//   IconButton,
//   Badge,
//   LinearProgress,
// } from '@mui/material';
// import {
//   Dashboard as DashboardIcon,
//   People as PeopleIcon,
//   Analytics as AnalyticsIcon,
//   Settings as SettingsIcon,
//   Notifications as NotificationsIcon,
//   Menu as MenuIcon,
//   Email as EmailIcon,
//   AccountCircle as AccountCircleIcon,
// } from '@mui/icons-material';
// import { useUserDashboard } from '@/customHooks/auth.query.hooks';

// const Dashboard = () => {
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [activePage, setActivePage] = useState('dashboard');

//   const { data: userDashboardData, isLoading: isUserDashboardDataLoading, isError: isUserDashboardDataError } = useUserDashboard();

//   console.log(userDashboardData);
//   if (isUserDashboardDataLoading) return <h2>Loading Dashboard...</h2>;
//   if (isUserDashboardDataError) return <h2>Failed to load dashboard</h2>;

//   const menuItems = [
//     { text: 'Dashboard', icon: <DashboardIcon />, id: 'dashboard' },
//     { text: 'Users', icon: <PeopleIcon />, id: 'users' },
//     { text: 'Analytics', icon: <AnalyticsIcon />, id: 'analytics' },
//     { text: 'Settings', icon: <SettingsIcon />, id: 'settings' },
//   ];

//   const statsData = [
//     { title: 'Total Users', value: '12,436', progress: 75, color: '#1976d2' },
//     { title: 'Revenue', value: '$24,580', progress: 60, color: '#2e7d32' },
//     { title: 'Conversion', value: '3.2%', progress: 45, color: '#ed6c02' },
//     { title: 'Sessions', value: '48,923', progress: 85, color: '#d32f2f' },
//   ];

//   const recentActivities = [
//     { user: 'John Doe', action: 'created new project', time: '2 min ago' },
//     { user: 'Sarah Smith', action: 'updated profile', time: '5 min ago' },
//     { user: 'Mike Johnson', action: 'completed task', time: '10 min ago' },
//     { user: 'Emily Brown', action: 'added new member', time: '15 min ago' },
//   ];

//   return (
//     <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
//       {/* Sidebar */}
//       <Drawer
//         variant="permanent"
//         sx={{
//           width: sidebarOpen ? 240 : 60,
//           flexShrink: 0,
//           '& .MuiDrawer-paper': {
//             width: sidebarOpen ? 240 : 60,
//             boxSizing: 'border-box',
//             backgroundColor: '#1a237e',
//             color: 'white',
//             transition: 'width 0.3s ease',
//             overflowX: 'hidden',
//           },
//         }}
//       >
//         <div style={{ padding: '20px', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
//           {sidebarOpen && (
//             <Typography variant="h6" style={{ fontWeight: 'bold', color: 'white' }}>
//               DASHBOARD
//             </Typography>
//           )}
//         </div>
        
//         <List>
//           {menuItems.map((item) => (
//             <ListItem
//               button
//               key={item.id}
//               onClick={() => setActivePage(item.id)}
//               style={{
//                 backgroundColor: activePage === item.id ? 'rgba(255,255,255,0.1)' : 'transparent',
//                 margin: '4px 8px',
//                 borderRadius: '8px',
//                 padding: '12px 16px',
//               }}
//             >
//               <ListItemIcon style={{ color: 'white', minWidth: '40px' }}>
//                 {item.icon}
//               </ListItemIcon>
//               {sidebarOpen && (
//                 <ListItemText 
//                   primary={item.text} 
//                   style={{ color: 'white' }}
//                 />
//               )}
//             </ListItem>
//           ))}
//         </List>
//       </Drawer>

//       {/* Main Content */}
//       <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
//         {/* Top Bar */}
//         <AppBar 
//           position="static" 
//           elevation={0}
//           style={{ backgroundColor: 'white', color: '#333' }}
//         >
//           <Toolbar>
//             <IconButton
//               edge="start"
//               style={{ marginRight: '16px', color: '#666' }}
//               onClick={() => setSidebarOpen(!sidebarOpen)}
//             >
//               <MenuIcon />
//             </IconButton>
            
//             <Typography variant="h6" style={{ flex: 1, fontWeight: 'bold' }}>
//               {activePage.charAt(0).toUpperCase() + activePage.slice(1)}
//             </Typography>
            
//             <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
//               <IconButton style={{ color: '#666' }}>
//                 <Badge badgeContent={4} color="error">
//                   <EmailIcon />
//                 </Badge>
//               </IconButton>
              
//               <IconButton style={{ color: '#666' }}>
//                 <Badge badgeContent={7} color="error">
//                   <NotificationsIcon />
//                 </Badge>
//               </IconButton>
              
//               <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
//                 <Avatar style={{ width: '32px', height: '32px', backgroundColor: '#1976d2' }}>
//                   <AccountCircleIcon />
//                 </Avatar>
//                 <Typography variant="body2" style={{ fontWeight: '500' }}>
//                   John Doe
//                 </Typography>
//               </div>
//             </div>
//           </Toolbar>
//         </AppBar>

//         {/* Page Content */}
//         <div style={{ padding: '24px', flex: 1 }}>
//           {/* Welcome Card */}
//           <Card style={{ marginBottom: '24px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
//             <CardContent style={{ padding: '24px' }}>
//               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                 <div>
//                   <Typography variant="h5" style={{ fontWeight: 'bold', marginBottom: '8px' }}>
//                     Welcome back, John! 👋
//                   </Typography>
//                   <Typography variant="body1" style={{ color: '#666' }}>
//                     Here's what's happening with your projects today.
//                   </Typography>
//                 </div>
//                 <div style={{ 
//                   padding: '16px', 
//                   backgroundColor: '#e3f2fd', 
//                   borderRadius: '8px',
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: '8px'
//                 }}>
//                   <DashboardIcon style={{ color: '#1976d2' }} />
//                   <Typography style={{ color: '#1976d2', fontWeight: 'bold' }}>
//                     Dashboard
//                   </Typography>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Stats Cards */}
//           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
//             {statsData.map((stat, index) => (
//               <Card 
//                 key={index} 
//                 style={{ 
//                   flex: '1 1 200px', 
//                   minWidth: '200px',
//                   borderRadius: '12px',
//                   boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
//                   borderLeft: `4px solid ${stat.color}`
//                 }}
//               >
//                 <CardContent style={{ padding: '20px' }}>
//                   <Typography variant="h6" style={{ fontWeight: 'bold', marginBottom: '8px' }}>
//                     {stat.title}
//                   </Typography>
//                   <Typography variant="h4" style={{ fontWeight: 'bold', marginBottom: '16px', color: stat.color }}>
//                     {stat.value}
//                   </Typography>
//                   <LinearProgress 
//                     variant="determinate" 
//                     value={stat.progress} 
//                     style={{ 
//                       height: '6px', 
//                       borderRadius: '3px',
//                       backgroundColor: '#f0f0f0'
//                     }}
//                     sx={{
//                       '& .MuiLinearProgress-bar': {
//                         backgroundColor: stat.color
//                       }
//                     }}
//                   />
//                   <Typography variant="body2" style={{ color: '#666', marginTop: '8px' }}>
//                     {stat.progress}% increase
//                   </Typography>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>

//           {/* Recent Activity and Quick Stats */}
//           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
//             {/* Recent Activity */}
//             <Card style={{ 
//               flex: '2 1 400px', 
//               borderRadius: '12px',
//               boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
//             }}>
//               <CardContent style={{ padding: '24px' }}>
//                 <Typography variant="h6" style={{ fontWeight: 'bold', marginBottom: '16px' }}>
//                   Recent Activity
//                 </Typography>
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//                   {recentActivities.map((activity, index) => (
//                     <div 
//                       key={index}
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '12px',
//                         padding: '12px',
//                         backgroundColor: '#f8f9fa',
//                         borderRadius: '8px'
//                       }}
//                     >
//                       <Avatar style={{ width: '32px', height: '32px', backgroundColor: '#1976d2' }}>
//                         {activity.user.charAt(0)}
//                       </Avatar>
//                       <div style={{ flex: 1 }}>
//                         <Typography variant="body2" style={{ fontWeight: '500' }}>
//                           {activity.user} {activity.action}
//                         </Typography>
//                         <Typography variant="caption" style={{ color: '#666' }}>
//                           {activity.time}
//                         </Typography>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Quick Stats */}
//             <Card style={{ 
//               flex: '1 1 250px',
//               borderRadius: '12px',
//               boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
//             }}>
//               <CardContent style={{ padding: '24px' }}>
//                 <Typography variant="h6" style={{ fontWeight: 'bold', marginBottom: '16px' }}>
//                   Quick Stats
//                 </Typography>
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//                   {[
//                     { label: 'Projects', value: '24', icon: <DashboardIcon /> },
//                     { label: 'Tasks', value: '18', icon: <AnalyticsIcon /> },
//                     { label: 'Teams', value: '8', icon: <PeopleIcon /> },
//                     { label: 'Messages', value: '32', icon: <EmailIcon /> },
//                   ].map((stat, index) => (
//                     <div
//                       key={index}
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         justifyContent: 'space-between',
//                         padding: '12px',
//                         backgroundColor: '#f8f9fa',
//                         borderRadius: '8px'
//                       }}
//                     >
//                       <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                         <div style={{ color: '#1976d2' }}>
//                           {stat.icon}
//                         </div>
//                         <Typography variant="body2" style={{ fontWeight: '500' }}>
//                           {stat.label}
//                         </Typography>
//                       </div>
//                       <Typography variant="body2" style={{ fontWeight: 'bold', color: '#1976d2' }}>
//                         {stat.value}
//                       </Typography>
//                     </div>
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;








// import { useState } from 'react';
// import {
//   Drawer,
//   AppBar,
//   Toolbar,
//   Typography,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   Box,
//   Card,
//   CardContent,
//   Avatar,
//   IconButton,
//   Badge,
//   LinearProgress,
// } from '@mui/material';
// import {
//   Dashboard as DashboardIcon,
//   People as PeopleIcon,
//   Analytics as AnalyticsIcon,
//   Settings as SettingsIcon,
//   Notifications as NotificationsIcon,
//   Menu as MenuIcon,
//   Email as EmailIcon,
//   AccountCircle as AccountCircleIcon,
// } from '@mui/icons-material';
// import { useUserDashboard } from '@/customHooks/auth.query.hooks';


// // Small styles for quick stats
// const quickStatBox = {
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'space-between',
//   padding: '12px',
//   backgroundColor: '#f8f9fa',
//   borderRadius: '8px',
// };

// const quickStatLeft = {
//   display: 'flex',
//   alignItems: 'center',
//   gap: '8px',
// };

// const quickStatValue = {
//   fontWeight: 'bold',
//   color: '#1976d2',
// };

// const Dashboard = () => {
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [activePage, setActivePage] = useState('dashboard');

//   const {
//     data: userDashboardData,
//     isLoading,
//     isError,
//   } = useUserDashboard();

//   if (isLoading) return <h2>Loading Dashboard...</h2>;
//   if (isError || !userDashboardData?.data) return <h2>Failed to load dashboard</h2>;

//   // Extract real API data
//   const { user, stats, allBookings } = userDashboardData.data;

//   const menuItems = [
//     { text: 'Dashboard', icon: <DashboardIcon />, id: 'dashboard' },
//     { text: 'Add Address', icon: <PeopleIcon />, id: 'address' },
//     { text: 'Analytics', icon: <AnalyticsIcon />, id: 'analytics' },
//     { text: 'Settings', icon: <SettingsIcon />, id: 'settings' },
//   ];

//   // Replace static stats with real stats
//   const statsData = [
//     { title: 'Total Bookings', value: stats.totalBookings, progress: 80, color: '#1976d2' },
//     { title: 'Completed', value: stats.completed, progress: 100, color: '#2e7d32' },
//     { title: 'Pending', value: stats.pending, progress: 40, color: '#ed6c02' },
//     { title: 'Total Spend', value: `₹${stats.totalSpend}`, progress: 90, color: '#d32f2f' },
//   ];

//   return (
//     <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
//       {/* Sidebar */}
//       <Drawer
//         variant="permanent"
//         sx={{
//           width: sidebarOpen ? 240 : 60,
//           flexShrink: 0,
//           '& .MuiDrawer-paper': {
//             width: sidebarOpen ? 240 : 60,
//             boxSizing: 'border-box',
//             backgroundColor: '#1a237e',
//             color: 'white',
//             transition: 'width 0.3s ease',
//             overflowX: 'hidden',
//           },
//         }}
//       >
//         <div style={{ padding: '20px', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
//           {sidebarOpen && (
//             <Typography variant="h6" style={{ fontWeight: 'bold', color: 'white' }}>
//               DASHBOARD
//             </Typography>
//           )}
//         </div>

//         <List>
//           {menuItems.map((item) => (
//             <ListItem
//               component="button"
//               key={item.id}
//               onClick={() => setActivePage(item.id)}
//               style={{
//                 backgroundColor: activePage === item.id ? 'rgba(255,255,255,0.1)' : 'transparent',
//                 margin: '4px 8px',
//                 borderRadius: '8px',
//                 padding: '12px 16px',
//               }}
//             >
//               <ListItemIcon style={{ color: 'white', minWidth: '40px' }}>
//                 {item.icon}
//               </ListItemIcon>
//               {sidebarOpen && (
//                 <ListItemText primary={item.text} style={{ color: 'white' }} />
//               )}
//             </ListItem>
//           ))}
//         </List>
//       </Drawer>

//       {/* Main Content */}
//       <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
//         {/* Top Bar */}
//         <AppBar position="static" elevation={0} style={{ backgroundColor: 'white', color: '#333' }}>
//           <Toolbar>
//             <IconButton edge="start" style={{ marginRight: '16px', color: '#666' }} onClick={() => setSidebarOpen(!sidebarOpen)}>
//               <MenuIcon />
//             </IconButton>

//             {/* Dynamic page title */}
//             <Typography variant="h6" style={{ flex: 1, fontWeight: 'bold' }}>
//               {activePage.charAt(0).toUpperCase() + activePage.slice(1)}
//             </Typography>

//             <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
//               <IconButton style={{ color: '#666' }}>
//                 <Badge badgeContent={4} color="error">
//                   <EmailIcon />
//                 </Badge>
//               </IconButton>

//               <IconButton style={{ color: '#666' }}>
//                 <Badge badgeContent={7} color="error">
//                   <NotificationsIcon />
//                 </Badge>
//               </IconButton>

//               {/* REAL USER NAME + PROFILE PIC */}
//               <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
//                 <Avatar src={user.profilePic} style={{ width: '32px', height: '32px' }} />
//                 <Typography variant="body2" style={{ fontWeight: '500' }}>
//                   {user.name}
//                 </Typography>
//               </div>
//             </div>
//           </Toolbar>
//         </AppBar>

//         {/* Page Content */}
//         <div style={{ padding: '24px', flex: 1 }}>
//           {/* Welcome Card */}
//           <Card style={{ marginBottom: '24px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
//             <CardContent style={{ padding: '24px' }}>
//               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                 <div>
//                   <Typography variant="h5" style={{ fontWeight: 'bold', marginBottom: '8px' }}>
//                     Welcome back, {user.name}! 👋
//                   </Typography>
//                   <Typography variant="body1" style={{ color: '#666' }}>
//                     Here's an overview of your service activity.
//                   </Typography>
//                 </div>

//                 <div
//                   style={{
//                     padding: '16px',
//                     backgroundColor: '#e3f2fd',
//                     borderRadius: '8px',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '8px',
//                   }}
//                 >
//                   <DashboardIcon style={{ color: '#1976d2' }} />
//                   <Typography style={{ color: '#1976d2', fontWeight: 'bold' }}>
//                     Dashboard
//                   </Typography>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Stats Cards – REAL DATA */}
//           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
//             {statsData.map((stat, index) => (
//               <Card
//                 key={index}
//                 style={{
//                   flex: '1 1 200px',
//                   minWidth: '200px',
//                   borderRadius: '12px',
//                   boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
//                   borderLeft: `4px solid ${stat.color}`,
//                 }}
//               >
//                 <CardContent style={{ padding: '20px' }}>
//                   <Typography variant="h6" style={{ fontWeight: 'bold', marginBottom: '8px' }}>
//                     {stat.title}
//                   </Typography>

//                   <Typography variant="h4" style={{ fontWeight: 'bold', marginBottom: '16px', color: stat.color }}>
//                     {stat.value}
//                   </Typography>

//                   <LinearProgress
//                     variant="determinate"
//                     value={stat.progress}
//                     style={{ height: '6px', borderRadius: '3px', backgroundColor: '#f0f0f0' }}
//                     sx={{
//                       '& .MuiLinearProgress-bar': { backgroundColor: stat.color },
//                     }}
//                   />

//                   <Typography variant="body2" style={{ color: '#666', marginTop: '8px' }}>
//                     {stat.progress}% growth
//                   </Typography>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>

//           {/* Recent Activity – REAL BOOKINGS */}
//           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
//             {/* Booking History */}
//             <Card style={{ flex: '2 1 400px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
//               <CardContent style={{ padding: '24px' }}>
//                 <Typography variant="h6" style={{ fontWeight: 'bold', marginBottom: '16px' }}>
//                   Recent Bookings
//                 </Typography>

//                 {allBookings.slice(0, 4).map((booking) => (
//                   <div
//                     key={booking._id}
//                     style={{
//                       display: 'flex',
//                       alignItems: 'center',
//                       gap: '12px',
//                       padding: '12px',
//                       backgroundColor: '#f8f9fa',
//                       borderRadius: '8px',
//                       marginBottom: '12px',
//                     }}
//                   >
//                     <Avatar style={{ backgroundColor: '#1976d2' }}>
//                       {booking.serviceId.name.charAt(0)}
//                     </Avatar>

//                     <div style={{ flex: 1 }}>
//                       <Typography variant="body2" style={{ fontWeight: '500' }}>
//                         {booking.serviceId.name}
//                       </Typography>

//                       <Typography variant="caption" style={{ color: '#666' }}>
//                         {new Date(booking.bookingDate).toDateString()} • {booking.timeSlot}
//                       </Typography>
//                     </div>

//                     <Typography
//                       variant="body2"
//                       style={{
//                         fontWeight: 'bold',
//                         color:
//                           booking.status === 'completed'
//                             ? '#2e7d32'
//                             : booking.status === 'pending'
//                             ? '#ed6c02'
//                             : '#d32f2f',
//                       }}
//                     >
//                       {booking.status}
//                     </Typography>
//                   </div>
//                 ))}
//               </CardContent>
//             </Card>

//             {/* Quick Stats – using API values */}
//             <Card
//               style={{
//                 flex: '1 1 250px',
//                 borderRadius: '12px',
//                 boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
//               }}
//             >
//               <CardContent style={{ padding: '24px' }}>
//                 <Typography variant="h6" style={{ fontWeight: 'bold', marginBottom: '16px' }}>
//                   Quick Stats
//                 </Typography>

//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//                   <div style={quickStatBox}>
//                     <div style={quickStatLeft}>
//                       <DashboardIcon style={{ color: '#1976d2' }} />
//                       <Typography variant="body2" style={{ fontWeight: '500' }}>
//                         Total Bookings
//                       </Typography>
//                     </div>
//                     <Typography style={quickStatValue}>{stats.totalBookings}</Typography>
//                   </div>

//                   <div style={quickStatBox}>
//                     <div style={quickStatLeft}>
//                       <AnalyticsIcon style={{ color: '#1976d2' }} />
//                       <Typography variant="body2" style={{ fontWeight: '500' }}>
//                         Completed
//                       </Typography>
//                     </div>
//                     <Typography style={quickStatValue}>{stats.completed}</Typography>
//                   </div>

//                   <div style={quickStatBox}>
//                     <div style={quickStatLeft}>
//                       <PeopleIcon style={{ color: '#1976d2' }} />
//                       <Typography variant="body2" style={{ fontWeight: '500' }}>
//                         Pending
//                       </Typography>
//                     </div>
//                     <Typography style={quickStatValue}>{stats.pending}</Typography>
//                   </div>

//                   <div style={quickStatBox}>
//                     <div style={quickStatLeft}>
//                       <EmailIcon style={{ color: '#1976d2' }} />
//                       <Typography variant="body2" style={{ fontWeight: '500' }}>
//                         Total Spend
//                       </Typography>
//                     </div>
//                     <Typography style={quickStatValue}>₹{stats.totalSpend}</Typography>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;























































import { useState } from "react";
import {
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Card,
  CardContent,
  Avatar,
  IconButton,
  Badge,
  LinearProgress,
} from "@mui/material";

import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Analytics as AnalyticsIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  Menu as MenuIcon,
  Email as EmailIcon,
} from "@mui/icons-material";

import { useUserDashboard } from "@/customHooks/auth.query.hooks";
import { useForm } from "react-hook-form";
import { IAddressPayload } from "@/typescript/user.interface";
import { useAddAddressMutation } from "@/customHooks/cms.query.hooks";

// Small styles for quick stats
const quickStatBox = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px",
  backgroundColor: "#f8f9fa",
  borderRadius: "8px",
};

const quickStatLeft = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
};

const quickStatValue = {
  fontWeight: "bold",
  color: "#1976d2",
};

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState("dashboard");

  // ❗ MUST BE OUTSIDE renderPage()
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<IAddressPayload>();

  const { mutate, isPending } = useAddAddressMutation();

  const onSubmit = (data: IAddressPayload) => {
    mutate(data, {
      onSuccess: () => {
        alert("Address Added Successfully!");
        reset();
      },
      onError: () => {
        alert("Failed to add address");
      },
    });
  };

  const { data: userDashboardData, isLoading, isError } = useUserDashboard();

  if (isLoading) return <h2>Loading Dashboard...</h2>;
  if (isError || !userDashboardData?.data)
    return <h2>Failed to load dashboard</h2>;

  const { user, stats, allBookings } = userDashboardData.data;

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, id: "dashboard" },
    { text: "Add Address", icon: <PeopleIcon />, id: "address" },
    { text: "Analytics", icon: <AnalyticsIcon />, id: "analytics" },
    { text: "Settings", icon: <SettingsIcon />, id: "settings" },
  ];

  const statsData = [
    { title: "Total Bookings", value: stats.totalBookings, progress: 80, color: "#1976d2" },
    { title: "Completed", value: stats.completed, progress: 100, color: "#2e7d32" },
    { title: "Pending", value: stats.pending, progress: 40, color: "#ed6c02" },
    { title: "Total Spend", value: `₹${stats.totalSpend}`, progress: 90, color: "#d32f2f" },
  ];

  // PAGE SWITCHING
  const renderPage = () => {
    if (activePage === "address") {
      return (
        <Card style={{ padding: "24px", borderRadius: "12px" }}>
          <Typography variant="h6" style={{ fontWeight: "bold", marginBottom: "16px" }}>
            Add New Address
          </Typography>

          <form
            onSubmit={handleSubmit(onSubmit)}
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <input
              placeholder="Address Label"
              {...register("label", { required: "Label is required" })}
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
              }}
            />
            {errors.label && <span style={{ color: "red" }}>{errors.label.message}</span>}

            <input
              placeholder="Full Address"
              {...register("address", { required: "Address is required" })}
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
              }}
            />
            {errors.address && <span style={{ color: "red" }}>{errors.address.message}</span>}

            <input
              placeholder="City"
              {...register("city", { required: "City is required" })}
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
              }}
            />
            {errors.city && <span style={{ color: "red" }}>{errors.city.message}</span>}

            <input
              placeholder="Pincode"
              {...register("pincode", {
                required: "Pincode is required",
                minLength: { value: 6, message: "Pincode must be 6 digits" },
                maxLength: { value: 6, message: "Pincode must be 6 digits" },
              })}
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
              }}
            />
            {errors.pincode && <span style={{ color: "red" }}>{errors.pincode.message}</span>}

            <button
              type="submit"
              style={{
                padding: "12px",
                backgroundColor: "#1976d2",
                color: "white",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              {isPending ? "Saving..." : "Save Address"}
            </button>
          </form>
        </Card>
      );
    }

    // Return ORIGINAL dashboard UI unchanged
    return (
      <>
        {/* --- WELCOME CARD --- */}
        <Card
          style={{
            marginBottom: "24px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <CardContent style={{ padding: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <Typography variant="h5" style={{ fontWeight: "bold", marginBottom: "8px" }}>
                  Welcome back, {user.name}! 👋
                </Typography>
                <Typography variant="body1" style={{ color: "#666" }}>
                  Here's an overview of your service activity.
                </Typography>
              </div>

              <div
                style={{
                  padding: "16px",
                  backgroundColor: "#e3f2fd",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <DashboardIcon style={{ color: "#1976d2" }} />
                <Typography style={{ color: "#1976d2", fontWeight: "bold" }}>Dashboard</Typography>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* --- STATS --- */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginBottom: "24px" }}>
          {statsData.map((stat, index) => (
            <Card
              key={index}
              style={{
                flex: "1 1 200px",
                minWidth: "200px",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                borderLeft: `4px solid ${stat.color}`,
              }}
            >
              <CardContent style={{ padding: "20px" }}>
                <Typography variant="h6" style={{ fontWeight: "bold", marginBottom: "8px" }}>
                  {stat.title}
                </Typography>

                <Typography
                  variant="h4"
                  style={{ fontWeight: "bold", marginBottom: "16px", color: stat.color }}
                >
                  {stat.value}
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={stat.progress}
                  style={{ height: "6px", borderRadius: "3px", backgroundColor: "#f0f0f0" }}
                  sx={{
                    "& .MuiLinearProgress-bar": { backgroundColor: stat.color },
                  }}
                />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* --- RECENT BOOKINGS --- */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
          <Card
            style={{
              flex: "2 1 400px",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <CardContent style={{ padding: "24px" }}>
              <Typography
                variant="h6"
                style={{ fontWeight: "bold", marginBottom: "16px" }}
              >
                Recent Bookings
              </Typography>

              {allBookings.slice(0, 4).map((booking) => (
                <div
                  key={booking._id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "8px",
                    marginBottom: "12px",
                  }}
                >
                  <Avatar style={{ backgroundColor: "#1976d2" }}>
                    {booking.serviceId.name.charAt(0)}
                  </Avatar>

                  <div style={{ flex: 1 }}>
                    <Typography variant="body2" style={{ fontWeight: "500" }}>
                      {booking.serviceId.name}
                    </Typography>

                    <Typography variant="caption" style={{ color: "#666" }}>
                      {new Date(booking.bookingDate).toDateString()} • {booking.timeSlot}
                    </Typography>
                  </div>

                  <Typography
                    variant="body2"
                    style={{
                      fontWeight: "bold",
                      color:
                        booking.status === "completed"
                          ? "#2e7d32"
                          : booking.status === "pending"
                          ? "#ed6c02"
                          : "#d32f2f",
                    }}
                  >
                    {booking.status}
                  </Typography>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* --- QUICK STATS --- */}
          <Card
            style={{
              flex: "1 1 250px",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <CardContent style={{ padding: "24px" }}>
              <Typography variant="h6" style={{ fontWeight: "bold", marginBottom: "16px" }}>
                Quick Stats
              </Typography>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={quickStatBox}>
                  <div style={quickStatLeft}>
                    <DashboardIcon style={{ color: "#1976d2" }} />
                    <Typography variant="body2">Total Bookings</Typography>
                  </div>
                  <Typography style={quickStatValue}>{stats.totalBookings}</Typography>
                </div>

                <div style={quickStatBox}>
                  <div style={quickStatLeft}>
                    <AnalyticsIcon style={{ color: "#1976d2" }} />
                    <Typography variant="body2">Completed</Typography>
                  </div>
                  <Typography style={quickStatValue}>{stats.completed}</Typography>
                </div>

                <div style={quickStatBox}>
                  <div style={quickStatLeft}>
                    <PeopleIcon style={{ color: "#1976d2" }} />
                    <Typography variant="body2">Pending</Typography>
                  </div>
                  <Typography style={quickStatValue}>{stats.pending}</Typography>
                </div>

                <div style={quickStatBox}>
                  <div style={quickStatLeft}>
                    <EmailIcon style={{ color: "#1976d2" }} />
                    <Typography variant="body2">Total Spend</Typography>
                  </div>
                  <Typography style={quickStatValue}>₹{stats.totalSpend}</Typography>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </>
    );
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: sidebarOpen ? 240 : 60,
          "& .MuiDrawer-paper": {
            width: sidebarOpen ? 240 : 60,
            backgroundColor: "#1a237e",
            color: "white",
            transition: "width 0.3s ease",
            overflowX: "hidden",
          },
        }}
      >
        <div style={{ padding: "20px", textAlign: "center" }}>
          {sidebarOpen && (
            <Typography variant="h6" style={{ fontWeight: "bold", color: "white" }}>
              DASHBOARD
            </Typography>
          )}
        </div>

        <List>
          {menuItems.map((item) => (
            <ListItem
              key={item.id}
              component="button"
              onClick={() => setActivePage(item.id)}
              style={{
                backgroundColor:
                  activePage === item.id ? "rgba(255,255,255,0.1)" : "transparent",
                margin: "4px 8px",
                borderRadius: "8px",
                padding: "12px 16px",
              }}
            >
              <ListItemIcon style={{ color: "white", minWidth: "40px" }}>
                {item.icon}
              </ListItemIcon>

              {sidebarOpen && (
                <ListItemText primary={item.text} style={{ color: "white" }} />
              )}
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <AppBar position="static" elevation={0} style={{ backgroundColor: "white", color: "#333" }}>
          <Toolbar>
            <IconButton
              edge="start"
              style={{ marginRight: "16px", color: "#666" }}
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <MenuIcon />
            </IconButton>

            <Typography variant="h6" style={{ flex: 1, fontWeight: "bold" }}>
              {activePage.charAt(0).toUpperCase() + activePage.slice(1)}
            </Typography>

            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <IconButton style={{ color: "#666" }}>
                <Badge badgeContent={4} color="error">
                  <EmailIcon />
                </Badge>
              </IconButton>

              <IconButton style={{ color: "#666" }}>
                <Badge badgeContent={7} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>

              <div style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                <Avatar src={user.profilePic} style={{ width: "32px", height: "32px" }} />
                <Typography variant="body2" style={{ fontWeight: "500" }}>
                  {user.name}
                </Typography>
              </div>
            </div>
          </Toolbar>
        </AppBar>

        <div style={{ padding: "24px", flex: 1 }}>{renderPage()}</div>
      </div>
    </div>
  );
};

export default Dashboard;



