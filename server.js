const express = require("express");
const app = express();
const path = require("path");

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;
const APP_MESSAGE = process.env.APP_MESSAGE || "Default message";

let items = [];

app.get("/api/items", (req, res) => {
  res.json({
    message: APP_MESSAGE,
    data: items
  });
});

app.post("/api/items", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  const newItem = { name };
  items.push(newItem);

  res.status(201).json({
    message: "Item added",
    data: newItem
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});