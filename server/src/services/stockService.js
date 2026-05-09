import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const FINNHUB_BASE_URL = "https://finnhub.io/api/v1";
const FINNHUB_API_KEY = process.env.FINNHUB_API_KEY;

const finnhub = axios.create({
  baseURL: FINNHUB_BASE_URL,
  params: {
    token: FINNHUB_API_KEY,
  },
});

export async function getQuote(ticker) {
  const response = await finnhub.get("/quote", {
    params: { symbol: ticker },
  });

  return response.data;
}

export async function getCompanyNews(ticker) {
  const today = new Date();
  const from = new Date();
  from.setDate(today.getDate() - 14);

  const formatDate = (date) => date.toISOString().slice(0, 10);

  const response = await finnhub.get("/company-news", {
    params: {
      symbol: ticker,
      from: formatDate(from),
      to: formatDate(today),
    },
  });

  return response.data;
}

export async function getCompanyProfile(ticker) {
  const response = await finnhub.get("/stock/profile2", {
    params: { symbol: ticker },
  });

  return response.data;
}

export async function getYahooHistory(ticker) {
  const response = await axios.get(
    `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}`,
    {
      params: {
        range: "1mo",
        interval: "1d",
      },
    }
  );

  return response.data;
}