// Address Location
export interface ILocation {
  lat: number;
  lng: number;
}

// User Address
export interface IUserAddress {
  _id: string;
  location: ILocation;
  label: string;
  address: string;
  city: string;
  pincode: string;
}

// User Object
export interface IUser {
  _id: string;
  name: string;
  email: string;
  profilePic: string;
  roleId: string;
  verified: boolean;
  skills: any[];
  documents: any[];
  serviceArea: any[];
  availability: boolean;
  earnings: number;
  addresses: IUserAddress[];
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// Stats
export interface IUserStats {
  _id: string | null;
  totalBookings: number;
  completed: number;
  cancelled: number;
  pending: number;
  totalSpend: number;
}

// Technician info inside booking
export interface ITechnicianShort {
  _id: string;
  name: string;
}

// Service info inside booking
export interface IServiceShort {
  _id: string;
  name: string;
  description: string;
  price: number;
}

// Category info inside booking
export interface ICategoryShort {
  _id: string;
  name: string;
}

// Booking Address
export interface IBookingAddress {
  _id: string;
  location: ILocation;
  label: string;
  address: string;
  city: string;
  pincode: string;
}

// Booking Item
export interface IBooking {
  _id: string;
  userId: string;
  technicianId: ITechnicianShort | null;
  serviceId: IServiceShort;
  categoryId: ICategoryShort;
  bookingDate: string;
  timeSlot: string;
  address: IBookingAddress;
  status: string;
  paymentStatus: string;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// Main Dashboard Data
export interface IUserDashboardData {
  user: IUser;
  stats: IUserStats;
  upcomingBookings: IBooking[];
  allBookings: IBooking[];
}

// Final API Response
export interface IUserDashboardResponse {
  success: boolean;
  message: string;
  data: IUserDashboardData;
}



export interface IAddressPayload {
  label: string;
  address: string;
  city: string;
  pincode: string;
}