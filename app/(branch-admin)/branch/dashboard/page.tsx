export default function BranchDashboardPage() {
  const stats = [
    { label: "Pending Orders", value: 14 },
    { label: "Preparing", value: 6 },
    { label: "Riders Online", value: 4 },
    { label: "Today Revenue", value: "Rs. 24,800" },
  ];

  return (
    <section className="flex flex-col gap-4">
      <div className="rounded-2xl border border-border bg-surface p-4">
        <h2 className="text-h3 text-foreground">Dashboard Overview</h2>
        <p className="text-sm text-foreground-muted">
          Real-time branch status and alerts will appear here.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border border-border bg-surface p-4"
          >
            <p className="text-sm text-foreground-muted">{stat.label}</p>
            <p className="mt-1 text-xl font-bold text-foreground">{stat.value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
