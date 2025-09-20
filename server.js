const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();
const session = require("express-session");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const morgan = require("morgan");
const authController = require("./controllers/auth.js");

// Set the port from environment variable or default to 3000
const port = process.env.PORT ? process.env.PORT : "3000";

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(morgan("dev"));

// ✅ Session middleware must come BEFORE mounting routes that use req.session
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })
);

// ✅ Now mount controllers AFTER session is set up
app.use("/auth", authController);

// Routes
app.get("/", (req, res) => {
  res.render("index.ejs", {
    user: req.session.user,
  });
});

app.get("/sign-up", async (req, res) => {
  res.render("auth/sign-up.ejs");
});

app.get("/sign-in", async (req, res) => {
  res.render("auth/sign-in.ejs");
});

// POST
app.post("/sign-in", async (req, res) => {
  res.send("Request to sign in received!");
});

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});
