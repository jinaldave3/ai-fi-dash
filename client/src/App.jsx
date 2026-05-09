import { useState, useEffect } from "react";
import api from "./services/api";

import SearchBar from "./components/SearchBar";
import KPIGrid from "./components/KPIGrid";
import PriceChart from "./components/PriceChart";
import NewsList from "./components/NewsList";
import InsightCard from "./components/InsightCard";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [quote, setQuote] = useState(null);
  const [history, setHistory] = useState([]);
  const [news, setNews] = useState([]);
  const [insight, setInsight] = useState(null);
  const [error, setError] = useState("");
  const [topGainers, setTopGainers] = useState([]);

  const runSearch = async (ticker) => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get(`/stock/${ticker}/dashboard`);

      setQuote(res.data.quote);
      setHistory(res.data.history || []);
      setNews(res.data.news || []);
      setInsight(res.data.insight || null);
    } catch (err) {
      console.error(err);
      setError(
        err?.response?.data?.error ||
          "Unable to fetch data. Please try again in a few seconds."
      );
      setQuote(null);
      setHistory([]);
      setNews([]);
      setInsight(null);
    } finally {
      setLoading(false);
    }
  };

  const loadTopGainers = async () => {
    try {
      const res = await api.get("/stock/top-gainers");
      setTopGainers(res.data || []);
    } catch (err) {
      console.error("Failed to load top gainers:", err);
    }
  };

  useEffect(() => {
    loadTopGainers();
  }, []);

  const isPositive = Number(quote?.change) >= 0;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="space-y-8">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-400">
              Market Intelligence
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
              AI Financial Insights Dashboard
            </h1>
            <p className="mt-3 max-w-2xl text-base text-slate-300 md:text-lg">
              Explore stock momentum, market signals, and headline-driven insights
              through a polished fintech dashboard experience.
            </p>

            <div className="mt-8">
              <SearchBar onSearch={runSearch} loading={loading} />
            </div>
          </div>

          {topGainers.length > 0 && (
            <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-white">
                    Top 3 Gainers
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Click a stock to load its dashboard
                  </p>
                </div>
                <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  Market movers
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {topGainers.map((stock) => (
                  <button
                    key={stock.ticker}
                    onClick={() => runSearch(stock.ticker)}
                    className="group rounded-2xl border border-slate-800 bg-slate-950/70 p-5 text-left transition hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-slate-900"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-2xl font-bold text-white">
                          {stock.ticker}
                        </p>
                        <p className="mt-1 text-sm text-slate-400">
                          Tap to analyze
                        </p>
                      </div>
                      <div className="rounded-xl bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                        Gainer
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="text-2xl font-semibold text-white">
                        {stock.price === "—" ? "Live" : `$${stock.price}`}
                      </p>
                      <p className="mt-1 text-sm font-medium text-emerald-400">
                        {stock.changeAmount === "—"
                          ? "Click to view"
                          : `+${stock.changeAmount} (${stock.changePercentage})`}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {loading && (
            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4 text-blue-300">
              Loading market data...
            </div>
          )}

          {error && (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-red-300">
              {error}
            </div>
          )}

          {quote && (
            <>
              <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl">
                <div className="text-center">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                    Selected Asset
                  </p>
                  <h2 className="mt-2 text-4xl font-bold tracking-wide text-white">
                    {quote.companyName || quote.ticker}
                  </h2>
                  <p className="mt-2 text-lg text-slate-400">{quote.ticker}</p>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
                    <p className="text-3xl font-semibold text-white">
                      ${quote.price}
                    </p>
                    <span
                      className={`rounded-full px-4 py-1 text-sm font-semibold ${
                        isPositive
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-red-500/15 text-red-400"
                      }`}
                    >
                      {isPositive ? "+" : ""}
                      {quote.change} ({quote.changePercent}%)
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-400">
                    Live market overview
                  </p>
                </div>
              </section>

              <KPIGrid quote={quote} />

              <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <div className="xl:col-span-2">
                  {history.length > 0 ? (
                    <PriceChart data={history} />
                  ) : (
                    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl">
                      <div className="mb-5">
                        <h2 className="text-2xl font-semibold text-white">
                          Price Trend
                        </h2>
                        <p className="mt-1 text-sm text-slate-400">
                          Historical chart data is unavailable on the current plan.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <InsightCard insight={insight} />
                </div>
              </div>

              <NewsList news={news} />
            </>
          )}

          <p className="pb-4 text-center text-xs text-slate-500">
            This dashboard is for informational purposes only and does not
            constitute financial advice.
          </p>
        </div>
      </div>
    </div>
  );
}