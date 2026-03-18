const express = require("express");
const app = express();

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`server is listining at port ${PORT}`);
});

// app.get("/hello", (req, res) => {
//   res.json({ message: "Hello world" });
// });

// app.get("/greet/:name", (req, res) => {
//   const name = req.params.name;
//   res.json({ message: `Hello ${name}!` });
// });

// app.get("/age/:number", (req, res) => {
//   const age = req.params.number;
//   res.json({ message: `YOU ARE ${age} old}` });
// });

// app.use(express.json());
// app.post("/user", (req, res) => {
//   const name = req.body.name;
//   const age = req.body.age;
//   res.json({ message: `${name} is ${age} years old ` });
// });
const users = [];

app.use(express.json());

app.post("/signup", (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  users.push({ email, password });

  res.json({ message: "User created successfully" });
});

console.log(users);

app.post("/login", (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    res.json({ message: "Login successful" });
  } else {
    res.json({ message: "Invalid email or password" });
  }
});
