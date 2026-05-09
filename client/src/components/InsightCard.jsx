export default function InsightCard({ insight }) {
  if (!insight) return null;

  const sections = [
    { title: "Drivers", items: insight.drivers },
    { title: "Risks", items: insight.risks },
    { title: "Opportunities", items: insight.opportunities },
  ];

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl">
      <div className="mb-5">
        <h2 className="text-2xl font-semibold text-white">AI Insights</h2>
        <p className="mt-1 text-sm text-slate-400">
          Structured summary of market context
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
        <p className="text-sm leading-7 text-slate-300">{insight.summary}</p>
      </div>

      <div className="mt-5 space-y-5">
        {sections.map((section) => (
          <div key={section.title}>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              {section.title}
            </h3>
            <ul className="mt-2 space-y-2">
              {section.items?.map((item, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-2 text-sm text-slate-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-5 text-xs text-slate-500">{insight.confidence_note}</p>
    </div>
  );
}