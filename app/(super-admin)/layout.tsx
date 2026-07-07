export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-neutral-200 p-4 dark:border-neutral-800">
        <p className="font-semibold">Super Admin</p>
        {/* TODO: nav links to /admin/dashboard, /admin/branches, /admin/users, /admin/menu-template, /admin/analytics */}
      </aside>
      <div className="flex-1">{children}</div>
    </div>
  );
}
