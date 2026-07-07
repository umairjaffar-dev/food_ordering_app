import type { Order } from "@/types/order";

/**
 * Temporary stand-in for the real `orders` table + API routes (Step 2/7/8).
 * Orders live in localStorage for now so the full place-order -> track -> reorder
 * loop is demonstrable without a backend. Every function is written the same
 * shape it would be as a fetch() call, to keep the swap-out painless later.
 */
const STORAGE_KEY = "sjf-orders";

function readAllOrders(): Order[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Order[];
  } catch {
    return [];
  }
}

function writeAllOrders(orders: Order[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

/** Generates an order ID in the SJF-XXXX format required by FR-C4. */
export function generateOrderId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `SJF-${randomDigits}`;
}

export function getOrders(): Order[] {
  return readAllOrders().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getOrderById(orderId: string): Order | undefined {
  return readAllOrders().find((order) => order.id === orderId);
}

export function saveOrder(order: Order) {
  const orders = readAllOrders();
  orders.push(order);
  writeAllOrders(orders);
}

export function updateOrderStatus(orderId: string, status: Order["status"]) {
  const orders = readAllOrders();
  const index = orders.findIndex((order) => order.id === orderId);
  if (index === -1) return;
  orders[index] = { ...orders[index], status };
  writeAllOrders(orders);
}
