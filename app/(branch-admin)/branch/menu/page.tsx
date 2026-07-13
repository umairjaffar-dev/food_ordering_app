export default function BranchMenuPage() {
  const mockItems = [
    { name: "Zinger Burger", price: "Rs. 549", availability: "Available" },
    { name: "Loaded Cheese Fries", price: "Rs. 429", availability: "Available" },
    { name: "Chicken Biryani", price: "Rs. 399", availability: "Out of stock" },
  ];

  return (
    <section className="flex flex-col gap-4">
      <div className="rounded-2xl border border-border bg-surface p-4">
        <h2 className="text-h3 text-foreground">Menu Management</h2>
        <p className="text-sm text-foreground-muted">
          Add, edit, and manage branch-specific menu availability and pricing.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-surface">
        <ul className="flex flex-col divide-y divide-border">
          {mockItems.map((item) => (
            <li key={item.name} className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{item.name}</p>
                <p className="text-sm text-foreground-muted">{item.price}</p>
              </div>
              <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground-muted">
                {item.availability}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
