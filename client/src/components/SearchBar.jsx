import { useState } from "react";

export default function SearchBar({ onSearch, loading }) {
  const [ticker, setTicker] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ticker.trim()) return;
    onSearch(ticker.trim().toUpperCase());
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 md:flex-row">
      <input
        type="text"
        value={ticker}
        onChange={(e) => setTicker(e.target.value)}
        placeholder="Search any US stock ticker (e.g. AAPL)"
        className="flex-1 rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 text-white placeholder:text-slate-500 outline-none transition focus:border-emerald-500"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-2xl bg-emerald-500 px-6 py-4 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Loading..." : "Analyze"}
      </button>
    </form>
  );
}