export type OrderStatus = "RECEIVED" | "PREPARING" | "ON_WAY" | "DELIVERED";
export type PaymentMethod = "COD" | "CARD";

export interface OrderItem {
  menuItemId: string;
  name: string;
  nameUr: string;
  price: number;
  quantity: number;
}

export interface DeliveryAddress {
  text: string;
  lat: number;
  lng: number;
}

/** Mirrors the future `orders` + `order_items` tables (FR-C4). Persisted to localStorage for now. */
export interface Order {
  id: string;
  branchId: string;
  branchName: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  address: DeliveryAddress;
  customerName: string;
  customerPhone: string;
  status: OrderStatus;
  createdAt: string;
}
