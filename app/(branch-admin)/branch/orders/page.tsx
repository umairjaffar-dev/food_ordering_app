export default function BranchOrdersPage() {
  const mockOrders = [
    { id: "#A-1042", customer: "Ali Khan", status: "Pending", total: "Rs. 1,240" },
    { id: "#A-1041", customer: "Sara Noor", status: "Preparing", total: "Rs. 980" },
    { id: "#A-1040", customer: "Umar Ahmed", status: "Ready", total: "Rs. 1,460" },
  ];

  return (
    <section className="flex flex-col gap-4">
      <div className="rounded-2xl border border-border bg-surface p-4">
        <h2 className="text-h3 text-foreground">Orders Queue</h2>
        <p className="text-sm text-foreground-muted">
          Order queue, status progression, and COD controls will live here.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-surface">
        <ul className="flex flex-col divide-y divide-border">
          {mockOrders.map((order) => (
            <li key={order.id} className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{order.id}</p>
                <p className="text-sm text-foreground-muted">{order.customer}</p>
              </div>
              <p className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground">
                {order.status}
              </p>
              <p className="text-sm font-semibold text-accent">{order.total}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
