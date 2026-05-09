# 📈 AI Financial Insights Dashboard

AI Financial Insights Dashboard is a modern fintech-style web application designed to provide users with real-time stock market data, company news, AI-generated insights, and interactive market visualizations.

The platform combines live financial APIs with AI-powered analysis to help users quickly understand stock performance, market sentiment, and trending financial news through an intuitive and responsive dashboard experience.

---

## 📌 Features

### 📊 Real-Time Stock Dashboard

* Search for any US stock ticker.
* View live stock price updates and daily percentage changes.
* Display company information and market metrics.
* Interactive stock trend visualization.

### 📰 Financial News Feed

* Fetch latest company-related financial news articles.
* Open news articles directly from the dashboard.
* Display market headlines and stock-specific updates.

### 🤖 AI Market Insights

* AI-generated summaries of stock performance and market activity.
* Highlights key market drivers, risks, and opportunities.
* Uses OpenAI-powered analysis with fallback insight generation.

### 📈 Stock Trend Visualization

* Interactive 30-day stock performance chart.
* Historical price data visualization.
* Responsive financial chart interface.

### 🎨 Modern Fintech UI

* Dark-mode inspired fintech dashboard design.
* Responsive and user-friendly interface.
* Styled market cards and KPI sections.

---

## 🛠️ Technologies Used

### Frontend

* React.js
* Vite
* Tailwind CSS
* Axios
* Recharts

### Backend

* Node.js
* Express.js

### APIs & Services

* Finnhub API (Stock Quotes, Company Profiles, News)
* Yahoo Finance API (Historical Chart Data)
* OpenAI API (AI Insights)

---

## 📂 File Structure

```txt
/ai-financial-dashboard
│── /client
│   ├── /src
│   │   ├── /components
│   │   │   ├── KPIGrid.jsx
│   │   │   ├── PriceChart.jsx
│   │   │   ├── NewsList.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── InsightCard.jsx
│   │   ├── /services
│   │   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│── /server
│   ├── /src
│   │   ├── /routes
│   │   │   ├── stocks.js
│   │   ├── /services
│   │   │   ├── stockService.js
│   │   │   ├── aiService.js
│   │   ├── index.js
│── README.md
```

---

## 🚀 Installation

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/ai-financial-insights-dashboard.git
cd ai-financial-insights-dashboard
```

---

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

---

### 3. Install Backend Dependencies

```bash
cd ../server
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file inside the `server` directory:

```env
PORT=5001
FINNHUB_API_KEY=your_finnhub_api_key
OPENAI_API_KEY=your_openai_api_key
```

---

## ▶️ Running the Project

### Start Backend

```bash
cd server
npm run dev
```

Backend runs on:

```txt
http://localhost:5001
```

---

### Start Frontend

Open a second terminal:

```bash
cd client
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

## 🔌 API Endpoints

### Dashboard Data

```http
GET /api/stock/:ticker/dashboard
```

Returns:

* stock quote
* historical chart data
* company news
* AI-generated insights

---

### Top Gainers

```http
GET /api/stock/top-gainers
```

Displays market movers on the homepage.

---

## 🔮 Future Improvements

* 📈 Real-time websocket stock updates
* 📊 Portfolio tracking and watchlists
* 🤖 AI-powered investment assistant chat
* 🌍 Market sector comparison dashboard
* 🔔 Stock alerts and notifications
* 📱 Enhanced mobile responsiveness
* 🎨 Advanced animations and transitions

---

## 🌟 Why I Built This

I built this project to combine:

* real-time financial market data
* AI-powered analysis
* modern fintech UI/UX
* full-stack engineering concepts

The goal was to create a realistic fintech-style application that demonstrates technical implementation, API integration, product thinking, and user-focused dashboard design relevant to software engineering and product-focused roles.

---

## ⚠️ Disclaimer

This project is for educational and informational purposes only and should not be considered financial advice.

---

## 👨‍💻 Author

Jinal Dave

* LinkedIn: [https://www.linkedin.com/in/jinal-dave-75594b247/](https://www.linkedin.com/in/jinal-dave-75594b247/)
* GitHub: [https://github.com/jinaldave3](https://github.com/jinaldave3)
* Portfolio: [https://jinaldave3.github.io/jinaldave-portfolio/](https://jinaldave3.github.io/jinaldave-portfolio/)
