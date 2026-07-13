import { BranchManagerShell } from "@/components/branch-manager/BranchManagerShell";

export default function BranchAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <BranchManagerShell>{children}</BranchManagerShell>;
}
