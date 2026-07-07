/** A snapshot of a MenuItem taken at add-to-cart time, plus the chosen quantity. */
export interface CartItem {
  menuItemId: string;
  branchId: string;
  name: string;
  nameUr: string;
  price: number;
  imageUrl: string;
  quantity: number;
}
