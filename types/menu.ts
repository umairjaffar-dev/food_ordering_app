export type MenuCategory = "BBQ" | "FAST_FOOD" | "DRINKS" | "DESSERTS" | "RICE";

/**
 * A dish scoped to a single branch. Two branches can have two separate MenuItem rows
 * for "the same" dish with different price/availability (FR-C2, FR-B3).
 */
export interface MenuItem {
  id: string;
  branchId: string;
  name: string;
  nameUr: string;
  description: string;
  descriptionUr: string;
  price: number;
  imageUrl: string;
  category: MenuCategory;
  isAvailable: boolean;
}
