export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface DashboardStats {
  totalOrders: number;
  activeDeliveries: number;
  totalDrivers: number;
  todayRevenue: number;
  ordersTrend?: number;
  deliveriesTrend?: number;
  driversTrend?: number;
  revenueTrend?: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  pickupAddress: string;
  deliveryAddress: string;
  status: 'pending' | 'assigned' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';
  driverId?: string;
  driverName?: string;
  items: OrderItem[];
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Driver {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicleType: string;
  vehicleNumber: string;
  status: 'active' | 'inactive' | 'on_delivery';
  currentLocation?: {
    lat: number;
    lng: number;
  };
  totalDeliveries?: number;
  rating?: number;
  createdAt: string;
}

export interface DeliveryLocation {
  deliveryId: string;
  driverId: string;
  driverName: string;
  orderId: string;
  location: {
    lat: number;
    lng: number;
  };
  status: string;
  timestamp: string;
}

export interface ChartData {
  name: string;
  value: number;
}
