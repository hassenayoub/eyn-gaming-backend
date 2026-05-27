const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let orders = [];

app.post("/api/order", (req, res) => {
  const { game, playerId, amount } = req.body;

  if (!game || !playerId || !amount) {
    return res.status(400).json({ message: "معلومات ناقصة" });
  }

  const newOrder = {
    id: orders.length + 1,
    game,
    playerId,
    amount,
    status: "قيد المعالجة",
  };

  orders.push(newOrder);

  res.json({
    message: "تم إنشاء الطلب بنجاح",
    order: newOrder,
  });
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
