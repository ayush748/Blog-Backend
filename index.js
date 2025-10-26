const express = require("express");
const app = express();
require("dotenv").config();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Database Connection
const dbConnect = require("./config/database");
dbConnect();

// Routes
const blogRoutes = require("./routes/blog");
app.use("/api/v1", blogRoutes);

// Default Route
app.get("/", (req, res) => {
  res.send("<h1>🏠 Home Page - Blog API Running</h1>");
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
