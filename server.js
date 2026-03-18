const express = require("express");
const app = express();

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`server is listining at port ${PORT}`);
});

app.get("/hello", (req, res) => {
  res.json({ message: "Hello world" });
});

app.get("/greet/:name", (req, res) => {
  const name = req.params.name;
  res.json({ message: `Hello ${name}!` });
});

app.get("/age/:number", (req, res) => {
  const age = req.params.number;
  res.json({ message: `YOU ARE ${age} old}` });
});
