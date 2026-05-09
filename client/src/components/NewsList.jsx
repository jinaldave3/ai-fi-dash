export default function NewsList({ news }) {
  if (!news || news.length === 0) return null;

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl">
      <div className="mb-5">
        <h2 className="text-2xl font-semibold text-white">Recent News</h2>
        <p className="mt-1 text-sm text-slate-400">
          Click any headline to open the original source
        </p>
      </div>

      <div className="space-y-4">
        {news.map((item, index) => (
          <a
            key={index}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl border border-slate-800 bg-slate-950/60 p-5 transition hover:border-emerald-500/30 hover:bg-slate-950"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-white">{item.title}</p>
                <p className="mt-2 text-sm text-slate-400">{item.source}</p>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {item.summary}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                Open
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}