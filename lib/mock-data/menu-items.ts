import type { MenuItem } from "@/types/menu";
import { BRANCHES } from "./branches";

/**
 * Stand-in for the Super Admin's "master menu template" (FR-S4) that every branch
 * inherits from when it's created. `basePrice` is what a branch gets by default —
 * individual branches can then override price/availability independently (FR-B3).
 */
const MASTER_MENU_TEMPLATE: Omit<MenuItem, "id" | "branchId">[] = [
  {
    name: "Chicken Tikka BBQ Platter",
    nameUr: "چکن تکہ بی بی کیو پلیٹر",
    description:
      "Charcoal-grilled chicken tikka served with mint chutney and salad.",
    descriptionUr:
      "کوئلے پر گرل کیا ہوا چکن تکہ، پودینے کی چٹنی اور سلاد کے ساتھ۔",
    price: 899,
    imageUrl:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500",
    category: "BBQ",
    isAvailable: true,
  },
  {
    name: "Seekh Kebab (6 pcs)",
    nameUr: "سیخ کباب (6 پیس)",
    description: "Juicy beef seekh kebabs, grilled to order.",
    descriptionUr: "رسیلے بیف سیخ کباب، آرڈر پر گرل کیے گئے۔",
    price: 749,
    imageUrl:
      "https://images.unsplash.com/photo-1626082927389-6cd097cee6a6?w=500",
    category: "BBQ",
    isAvailable: false,
  },
  {
    name: "Zinger Burger",
    nameUr: "زنگر برگر",
    description:
      "Crispy fried chicken fillet, lettuce & mayo in a toasted bun.",
    descriptionUr:
      "کرسپی فرائیڈ چکن فلیٹ، لیٹش اور مایونیز کے ساتھ ٹوسٹ شدہ بن میں۔",
    price: 549,
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    category: "FAST_FOOD",
    isAvailable: true,
  },
  {
    name: "Loaded Cheese Fries",
    nameUr: "لوڈڈ چیز فرائز",
    description: "Crispy fries topped with melted cheese and jalapeños.",
    descriptionUr: "کرسپی فرائز جن پر پگھلا ہوا چیز اور جالاپینو ہیں۔",
    price: 429,
    imageUrl:
      "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=500",
    category: "FAST_FOOD",
    isAvailable: true,
  },
  {
    name: "Chicken Biryani",
    nameUr: "چکن بریانی",
    description: "Fragrant basmati rice slow-cooked with spiced chicken.",
    descriptionUr: "مصالحہ دار چکن کے ساتھ پکائے گئے خوشبودار باسمتی چاول۔",
    price: 399,
    imageUrl:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=500",
    category: "RICE",
    isAvailable: true,
  },
  {
    name: "Chicken Pulao",
    nameUr: "چکن پلاؤ",
    description: "Classic Rawalpindi-style pulao rice with tender chicken.",
    descriptionUr: "کلاسک راولپنڈی طرز کا پلاؤ چاول نرم چکن کے ساتھ۔",
    price: 379,
    imageUrl:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500",
    category: "RICE",
    isAvailable: false,
  },
  {
    name: "Soft Drink (500ml)",
    nameUr: "سافٹ ڈرنک (500ml)",
    description: "Chilled soft drink of your choice.",
    descriptionUr: "آپ کی پسند کا ٹھنڈا سافٹ ڈرنک۔",
    price: 120,
    imageUrl:
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500",
    category: "DRINKS",
    isAvailable: true,
  },
  {
    name: "Fresh Lime Soda",
    nameUr: "فریش لائم سوڈا",
    description: "Refreshing lime soda, sweet or salted.",
    descriptionUr: "تازگی بخش لائم سوڈا، میٹھا یا نمکین۔",
    price: 150,
    imageUrl:
      "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=500",
    category: "DRINKS",
    isAvailable: true,
  },
  {
    name: "Gulab Jamun (2 pcs)",
    nameUr: "گلاب جامن (2 پیس)",
    description: "Warm milk-solid dumplings soaked in rose-flavored syrup.",
    descriptionUr: "گرم گلاب کے شربت میں بھگوئے ہوئے میٹھے گولے۔",
    price: 180,
    imageUrl:
      "https://images.unsplash.com/photo-1601303516361-e0cb75fb8d3a?w=500",
    category: "DESSERTS",
    isAvailable: true,
  },
  {
    name: "Kheer",
    nameUr: "کھیر",
    description:
      "Traditional rice pudding garnished with almonds and pistachios.",
    descriptionUr: "بادام اور پستے سے سجی روایتی چاول کی کھیر۔",
    price: 200,
    imageUrl:
      "https://images.unsplash.com/photo-1626200924614-9b8b0b0b0b0b?w=500",
    category: "DESSERTS",
    isAvailable: true,
  },
];

/**
 * Materializes the master template into per-branch rows, the same way a real
 * "create branch from template" action would (FR-S4). A couple of items are
 * nudged to demonstrate that price/availability are legitimately independent
 * per branch (FR-B3, FR-C2).
 */
function buildMenuItemsForAllBranches(): MenuItem[] {
  const items: MenuItem[] = [];

  BRANCHES.forEach((branch, branchIndex) => {
    MASTER_MENU_TEMPLATE.forEach((template, itemIndex) => {
      const isSecondBranch = branchIndex === 1;
      const isOutOfStockDemoItem = isSecondBranch && itemIndex === 0;

      items.push({
        ...template,
        id: `${branch.id}-item-${itemIndex}`,
        branchId: branch.id,
        // Blue Area branch charges slightly more, just like real branches can (FR-B3).
        price: isSecondBranch
          ? Math.round(template.price * 1.08)
          : template.price,
        isAvailable: isOutOfStockDemoItem ? false : template.isAvailable,
      });
    });
  });

  return items;
}

export const MENU_ITEMS: MenuItem[] = buildMenuItemsForAllBranches();
