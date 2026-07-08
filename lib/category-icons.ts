import { Flame, Sandwich, CupSoda, IceCreamBowl, Soup, type LucideIcon } from "lucide-react";
import type { MenuCategory } from "@/types/menu";

/**
 * Single source of truth for category iconography, shared by the home
 * storefront's category row and the menu page's filter chips so both stay
 * visually in sync if a category's icon ever changes.
 */
export const CATEGORY_ICONS: Record<MenuCategory, LucideIcon> = {
  BBQ: Flame,
  FAST_FOOD: Sandwich,
  DRINKS: CupSoda,
  DESSERTS: IceCreamBowl,
  RICE: Soup,
};
