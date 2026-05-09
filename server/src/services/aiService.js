import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateInsights({ ticker, quote, news }) {
  const headlines = news.map((item) => `- ${item.title}`).join("\n");

  const prompt = `
You are a financial insights assistant.
Analyze the following data for ${ticker}.

Quote:
Price: ${quote?.price}
Change: ${quote?.change} (${quote?.changePercent}%)
30-day high: ${quote?.high30d}
30-day low: ${quote?.low30d}
Volume: ${quote?.volume}

News:
${headlines}

Return valid JSON with this exact shape:
{
  "summary": "2-3 sentence summary",
  "drivers": ["item 1", "item 2"],
  "risks": ["item 1", "item 2"],
  "opportunities": ["item 1", "item 2"],
  "confidence_note": "Informational only, not investment advice."
}
`;

  try {
    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
    });

    const text = response.output_text;

    try {
      return JSON.parse(text);
    } catch {
      return {
        summary: text,
        drivers: [],
        risks: [],
        opportunities: [],
        confidence_note: "Informational only, not investment advice.",
      };
    }
  } catch (error) {
    console.error("AI SERVICE ERROR:", error?.message || error);

    return {
      summary: `${ticker} has shown recent market movement based on the latest available price data and headlines.`,
      drivers: [
        "Recent price trend over the last 30 trading days",
        "Headline-driven market sentiment",
      ],
      risks: [
        "Short-term volatility",
        "News and earnings-related swings",
      ],
      opportunities: [
        "Momentum continuation if sentiment improves",
        "Potential entry points during pullbacks",
      ],
      confidence_note:
        "Fallback insights shown because live AI generation is currently unavailable.",
    };
  }
}