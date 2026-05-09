export default function TaskStats({ stats }) {
  const cards = [
    { label: "All Tasks", value: stats.all || 0 },
    { label: "Completed", value: stats.completed || 0 },
    { label: "Pending", value: stats.pending || 0 }
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <div key={card.label} className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">{card.label}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
