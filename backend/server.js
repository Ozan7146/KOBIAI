const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ DASHBOARD
app.get("/api/dashboard/stats", (req, res) => {
  res.json({
    total_orders_today: 12,
    orders_this_week: 85,
    pending_orders: 5,
    orders_shipped_today: 7,
    total_revenue_today: 12500,
    total_revenue_week: 82000,
    low_stock_products: 3,
    delayed_shipments: 2,
  });
});

// ✅ ACTIVITY
app.get("/api/activity", (req, res) => {
  res.json([
    {
      id: "ORD-1",
      customer_name: "Ahmet",
      total_amount: 1200,
      status: "pending",
      updated_at: new Date(),
    },
  ]);
});

// ✅ TREND
app.get("/api/trend", (req, res) => {
  res.json([
    { date: "1 May", orders: 10 },
    { date: "2 May", orders: 15 },
    { date: "3 May", orders: 8 },
    { date: "4 May", orders: 20 },
  ]);
});

// ✅ AI
app.get("/api/ai/insights", (req, res) => {
  res.json({
    insights: [
      {
        type: "info",
        title: "Satış Artışı",
        message: "Satışlar %20 arttı",
        icon: "📈",
      },
    ],
  });
});

app.listen(5000, () => {
  console.log("Backend 5000 portunda çalışıyor 🚀");
});