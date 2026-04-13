// server/server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/register", (req, res) => {
  const { date, tickets } = req.body;

  console.log("Received:", date, tickets);

  res.json({
    message: "Event registered successfully",
    data: { date, tickets }
  });
});

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});