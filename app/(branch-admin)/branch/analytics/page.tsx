export default function BranchAnalyticsPage() {
  const mockKpis = [
    { label: "Today Orders", value: 62 },
    { label: "Average Ticket", value: "Rs. 870" },
    { label: "Best Seller", value: "Zinger Burger" },
  ];

  return (
    <section className="flex flex-col gap-4">
      <div className="rounded-2xl border border-border bg-surface p-4">
        <h2 className="text-h3 text-foreground">Branch Analytics</h2>
        <p className="text-sm text-foreground-muted">
          Daily/weekly/monthly sales and best-seller insights will appear here.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {mockKpis.map((kpi) => (
          <article
            key={kpi.label}
            className="rounded-2xl border border-border bg-surface p-4"
          >
            <p className="text-sm text-foreground-muted">{kpi.label}</p>
            <p className="mt-1 text-lg font-bold text-foreground">{kpi.value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
