export default function BranchAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-neutral-200 p-4 dark:border-neutral-800">
        <p className="font-semibold">Branch Manager</p>
        {/* TODO: nav links to /branch/dashboard, /branch/orders, /branch/menu, /branch/riders, /branch/analytics */}
      </aside>
      <div className="flex-1">{children}</div>
    </div>
  );
}
