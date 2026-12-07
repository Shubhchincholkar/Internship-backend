export default function DashboardCards({ employees }) {
  const total = employees.length;
  const active = employees.filter((e) => e.status === "active").length;
  const departments = new Set(employees.map((e) => e.department)).size;

  const cards = [
    { label: "Total Employees", value: total },
    { label: "Active", value: active },
    { label: "Departments", value: departments },
    { label: "Inactive", value: total - active },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 px-6 pt-6 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className="glass rounded-xl p-4">
          <p className="text-sm text-[var(--color-muted)]">{card.label}</p>
          <p className="mt-1 text-2xl font-bold neon-text">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
