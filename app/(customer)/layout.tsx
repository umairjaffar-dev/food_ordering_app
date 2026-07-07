import { Header } from "@/components/customer/Header";
import { BottomNav } from "@/components/customer/BottomNav";
import { BranchModal } from "@/components/customer/BranchModal";
import { BranchAutoDetect } from "@/components/customer/BranchAutoDetect";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 dark:bg-neutral-950">
      <BranchAutoDetect />
      <Header />
      {/* pb-20 keeps content clear of the fixed bottom tab bar on mobile/tablet */}
      <div className="flex-1 pb-20 md:pb-0">{children}</div>
      <BottomNav />
      <BranchModal />
    </div>
  );
}
