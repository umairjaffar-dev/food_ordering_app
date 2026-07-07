import { Suspense } from "react";
import { MenuBrowser } from "@/components/customer/MenuBrowser";
import { RequireBranch } from "@/components/customer/RequireBranch";

export default function MenuPage() {
  return (
    <RequireBranch>
      <Suspense>
        <MenuBrowser />
      </Suspense>
    </RequireBranch>
  );
}
