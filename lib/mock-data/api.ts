import type { Branch } from "@/types/branch";
import type { MenuItem } from "@/types/menu";
import { BRANCHES } from "./branches";
import { MENU_ITEMS } from "./menu-items";

/**
 * Every function here has the exact async shape a real fetch-from-API/DB call
 * would have (returns a Promise, can fail, has latency). That means the
 * TanStack Query hooks calling these today will keep working unchanged in
 * Step 2+ once these bodies are swapped for real `fetch()`/SQL calls.
 */
function networkDelay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchBranches(): Promise<Branch[]> {
  await networkDelay(200);
  return BRANCHES.filter((b) => b.isActive);
}

export async function fetchMenuItemsByBranch(
  branchId: string,
): Promise<MenuItem[]> {
  await networkDelay();
  return MENU_ITEMS.filter((item) => item.branchId === branchId);
}
