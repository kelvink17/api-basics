const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const app = express();

app.use(express.json());
// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`server is listining at port ${PORT}`);
// });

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
// const users = [];

// app.use(express.json());

// app.post("/signup", (req, res) => {
//   const email = req.body.email;
//   const password = req.body.password;

//   users.push({ email, password });

//   res.json({ message: "User created successfully" });
// });

// console.log(users);

// app.post("/login", (req, res) => {
//   const email = req.body.email;
//   const password = req.body.password;

//   const user = users.find((u) => u.email === email && u.password === password);

//   if (user) {
//     res.json({ message: "Login successful" });
//   } else {
//     res.json({ message: "Invalid email or password" });
//   }
// });

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
});

const User = mongoose.model("User", userSchema);

app.post("/signup", async (req, res) => {
  const { email, password } = req.body;

  // check if user exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    email,
    password: hashedPassword,
  });

  await newUser.save();

  res.json({ message: "User created successfully" });
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.json({ message: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (isMatch) {
    res.json({ message: "Login successful" });
  } else {
    res.json({ message: "Invalid password" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
