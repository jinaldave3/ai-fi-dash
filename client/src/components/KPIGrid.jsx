export default function KPIGrid({ quote }) {
  if (!quote) return null;

  const isPositive = Number(quote.change) >= 0;

  const items = [
    { label: "Price", value: `$${quote.price}` },
    {
      label: "Daily Change",
      value: `${isPositive ? "+" : ""}${quote.change} (${quote.changePercent}%)`,
      highlight: true,
      positive: isPositive,
    },
    { label: "30D High", value: `$${quote.high30d}` },
    { label: "30D Low", value: `$${quote.low30d}` },
    { label: "Volume", value: Number(quote.volume).toLocaleString() },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg"
        >
          <p className="text-sm text-slate-400">{item.label}</p>
          <p
            className={`mt-3 text-2xl font-semibold ${
              item.highlight
                ? item.positive
                  ? "text-emerald-400"
                  : "text-red-400"
                : "text-white"
            }`}
          >
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}