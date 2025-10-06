/* ================================
 * 📘 GLOBAL TYPE DEFINITIONS
 * ================================ */

/* --- User --- */
export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // không nên trả về từ API
  phone?: string;
  role: "admin" | "staff" | "customer";
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
}

/* --- Drink --- */
export interface Drink {
  id: string;
  name: string;
  category?: string; // trà sữa, cà phê, nước ép...
  image: string;
  price: number;
  description?: string;
  available?: boolean;
  branchId?: string; // chi nhánh đang bán
}

/* --- Table (bàn khách ngồi) --- */
export interface Table {
  id: string;
  name: string;
  branchId: string;
  status: "available" | "occupied" | "reserved";
}

/* --- Branch (chi nhánh) --- */
export interface Branch {
  id: string;
  name: string;
  address: string;
  phone?: string;
  managerId?: string;
}

/* --- Order --- */
export interface OrderItem {
  drinkId: string;
  quantity: number;
  note?: string;
  drink?: Drink; // optional: khi lấy dữ liệu chi tiết
}

export interface Order {
  id: string;
  userId: string;
  tableId?: string;
  branchId: string;
  items: OrderItem[];
  totalPrice: number;
  paymentMethod: "cash" | "qr" | "credit";
  status: "pending" | "processing" | "completed" | "cancelled";
  createdAt?: string;
  updatedAt?: string;
}

export interface Revenue {
  date: string; // YYYY-MM-DD
  branchId: string;
  totalOrders: number;
  totalRevenue: number;
}

/* --- API Response chung --- */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

/* --- Navigation (nếu dùng React Navigation) --- */
export type RootStackParamList = {
  Home: undefined;
  DrinkDetail: { id: string };
  Cart: undefined;
  Checkout: { orderId: string };
  Profile: undefined;
  AdminDashboard: undefined;
};
