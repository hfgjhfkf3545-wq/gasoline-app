
export enum OrderStatus {
  PENDING = 'PENDING',
  ASSIGNED = 'ASSIGNED',
  IN_TRANSIT = 'IN_TRANSIT',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum UserRole {
  ADMIN = 'ADMIN',
  SUPERVISOR = 'SUPERVISOR',
  DRIVER = 'DRIVER',
  CONSUMER = 'CONSUMER'
}

export interface Permission {
  id: string;
  name: string;
  enabled: boolean;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  type: 'info' | 'warning' | 'error' | 'success';
}

export interface GasSensor {
  id: string;
  name: string;
  location: string;
  currentLevel: number;
  pressure: number;
  lastSync: string;
  isPaired: boolean;
  batteryLevel: number;
  cylinderId?: string;
}

export interface Order {
  id: string;
  customerName: string;
  address: string;
  status: OrderStatus;
  timestamp: string;
  driverId?: string;
  sensorId?: string;
}

export interface SystemReport {
  title: string;
  value: string | number;
  trend: 'up' | 'down';
  percentage: string;
}
