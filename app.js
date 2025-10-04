const express = require("express");
const app = express();
const items = require("./fakeDB");

app.get("/items", (req, res) => {
  res.send(items);
});

app.post("/items", (req, res) => {
  const { name, price } = req.query;
  const item = { name, price };
  items.push(item);
  res.json({ Added: item });
});

app.get("/items/:name", (req, res) => {
  const item = req.params.name;
  const requestedItem = items.filter((i) => {
    return i.name === item;
  });
  res.json(requestedItem[0]);
});

app.patch("/items/:name", (req, res) => {
  const item = req.params.name;
  const { name, price } = req.query;
  for (let i = 0; i < items.length; i++) {
    if (items[i].name === item) {
      if (name !== undefined) items[i].name = name;
      if (price !== undefined) items[i].price = price;
      res.json({ Updated: items[i] });
    }
  }
});

app.delete("/items/:name", (req, res) => {
  const item = req.params.name;
  for (let i = 0; i < items.length; i++) {
    if (items[i].name === item) {
      items.splice(i, 1);
    }
  }
  res.json({ Message: "Deleted" });
});

app.listen(3000, () => {
  console.log("Starting Server");
});

module.exports = app;
