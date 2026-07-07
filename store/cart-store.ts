import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem } from "@/types/cart";
import type { MenuItem } from "@/types/menu";

interface CartState {
  branchId: string | null;
  items: CartItem[];
  addItem: (item: MenuItem) => void;
  removeItem: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      branchId: null,
      items: [],

      addItem: (menuItem) => {
        const { items, branchId } = get();

        // A cart can only contain items from one branch at a time — adding from a
        // different branch starts a fresh cart, same as most food delivery apps.
        if (branchId && branchId !== menuItem.branchId) {
          const confirmed = window.confirm(
            "Your cart has items from a different branch. Starting a new cart will clear it. Continue?",
          );
          if (!confirmed) return;
          set({ items: [], branchId: menuItem.branchId });
        }

        const existing = items.find((item) => item.menuItemId === menuItem.id);
        if (existing) {
          set({
            branchId: menuItem.branchId,
            items: items.map((item) =>
              item.menuItemId === menuItem.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          });
          return;
        }

        set({
          branchId: menuItem.branchId,
          items: [
            ...get().items,
            {
              menuItemId: menuItem.id,
              branchId: menuItem.branchId,
              name: menuItem.name,
              nameUr: menuItem.nameUr,
              price: menuItem.price,
              imageUrl: menuItem.imageUrl,
              quantity: 1,
            },
          ],
        });
      },

      removeItem: (menuItemId) =>
        set((state) => ({
          items: state.items.filter((item) => item.menuItemId !== menuItemId),
        })),

      updateQuantity: (menuItemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(menuItemId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.menuItemId === menuItemId ? { ...item, quantity } : item,
          ),
        }));
      },

      clearCart: () => set({ items: [], branchId: null }),
    }),
    {
      // "Cart persists across page reloads" (FR-C3) -> localStorage, not sessionStorage.
      name: "sjf-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export function getCartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
