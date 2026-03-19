export interface Vehicle {
  id: number;
  name: string;
  category: string;
  model: string;
  city: string;
  pickupAddress: string;
  dailyRate: number;
  imageUrl: string;
  isAvailable: boolean;
}

export interface CreateVehicle {
  name: string;
  category: string;
  model: string;
  city: string;
  pickupAddress: string;
  dailyRate: number;
  imageUrl: string;
  isAvailable: boolean;
}

export interface Booking {
  id: number;
  vehicleId: number;
  vehicleName: string;
  customerName: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: string;
}

export interface CreateBooking {
  vehicleId: number;
  customerName: string;
  startDate: string;
  endDate: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  username: string;
  role: string;
}
