import express from "express";
import {
  getQuote,
  getCompanyNews,
  getCompanyProfile,
  getYahooHistory,
} from "../services/stockService.js";
import { generateInsights } from "../services/aiService.js";

const router = express.Router();

function formatYahooHistory(raw) {
  const result = raw?.chart?.result?.[0];

  if (!result) return [];

  const timestamps = result.timestamp || [];
  const quote = result.indicators?.quote?.[0];

  if (!quote) return [];

  return timestamps.map((timestamp, index) => ({
    date: new Date(timestamp * 1000).toISOString().slice(0, 10),
    close: Number(quote.close[index]?.toFixed(2)),
    high: Number(quote.high[index]?.toFixed(2)),
    low: Number(quote.low[index]?.toFixed(2)),
    volume: Number(quote.volume[index] || 0),
  })).filter((item) => !Number.isNaN(item.close));
}

router.get("/top-gainers", async (req, res) => {
  try {
    const fallbackGainers = [
      {
        ticker: "NVDA",
        price: "—",
        changeAmount: "—",
        changePercentage: "—",
      },
      {
        ticker: "TSLA",
        price: "—",
        changeAmount: "—",
        changePercentage: "—",
      },
      {
        ticker: "AMD",
        price: "—",
        changeAmount: "—",
        changePercentage: "—",
      },
    ];

    res.json(fallbackGainers);
  } catch (error) {
    console.error("TOP GAINERS ERROR:", error);
    res.status(500).json({ error: "Failed to load top gainers" });
  }
});

router.get("/:ticker/dashboard", async (req, res) => {
  try {
    const ticker = req.params.ticker.toUpperCase();

    const [quoteRaw, newsRaw, profileRaw, historyRaw] = await Promise.all([
      getQuote(ticker),
      getCompanyNews(ticker),
      getCompanyProfile(ticker),
      getYahooHistory(ticker),
    ]);

    const history = formatYahooHistory(historyRaw);

    if (!quoteRaw || quoteRaw.c === 0) {
      return res.status(404).json({
        error: "Ticker not found or no market data available.",
      });
    }

    const quote = {
      ticker,
      companyName: profileRaw?.name || ticker,
      price: Number(quoteRaw.c).toFixed(2),
      change: Number(quoteRaw.d).toFixed(2),
      changePercent: Number(quoteRaw.dp).toFixed(2),
      high30d: history.length
        ? Math.max(...history.map((h) => h.high)).toFixed(2)
        : Number(quoteRaw.h).toFixed(2),
      low30d: history.length
        ? Math.min(...history.map((h) => h.low)).toFixed(2)
        : Number(quoteRaw.l).toFixed(2),
      volume: history[history.length - 1]?.volume || 0,
    };

    const news = (newsRaw || []).slice(0, 8).map((item) => ({
      title: item.headline,
      source: item.source,
      url: item.url,
      summary: item.summary,
      date: item.datetime
        ? new Date(item.datetime * 1000).toISOString().slice(0, 10)
        : "",
    }));

    const insight = await generateInsights({
      ticker,
      quote,
      news,
    });

    res.json({
      quote,
      history,
      news,
      insight,
    });
  } catch (error) {
    console.error(
      "DASHBOARD ERROR:",
      error?.response?.data || error.message || error
    );

    res.status(500).json({
      error: "Failed to load dashboard data.",
    });
  }
});

export default router;