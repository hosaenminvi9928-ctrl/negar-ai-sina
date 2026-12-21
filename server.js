
const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("سلام! من نگار هستم ❤️ آماده‌ام!");
});

app.post("/chat", (req, res) => {
  const message = req.body.message || "";

  res.json({
    reply: "سلام عزیزم! من نگار هستم. گفتی: " + message
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Negar AI is running on port " + PORT);
});
