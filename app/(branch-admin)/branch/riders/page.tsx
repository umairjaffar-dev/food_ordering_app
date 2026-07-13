export default function BranchRidersPage() {
  const mockRiders = [
    { name: "Bilal", status: "Online", assignedOrder: "#A-1041" },
    { name: "Hamza", status: "Online", assignedOrder: "#A-1040" },
    { name: "Adeel", status: "Offline", assignedOrder: "-" },
  ];

  return (
    <section className="flex flex-col gap-4">
      <div className="rounded-2xl border border-border bg-surface p-4">
        <h2 className="text-h3 text-foreground">Riders</h2>
        <p className="text-sm text-foreground-muted">
          Rider availability, assignment, and capacity controls will appear here.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-surface">
        <ul className="flex flex-col divide-y divide-border">
          {mockRiders.map((rider) => (
            <li key={rider.name} className="flex items-center justify-between gap-3 p-4">
              <p className="font-semibold text-foreground">{rider.name}</p>
              <p className="text-sm text-foreground-muted">{rider.assignedOrder}</p>
              <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground-muted">
                {rider.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
