require("dotenv").config();

const express = require("express");
const pool = require("./config/db");
const profileRoutes = require("./routes/profileRoutes");
const { notFound, errorHandler } = require("./middleware/errors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/profiles", profileRoutes);

app.use(notFound);
app.use(errorHandler);

async function startServer() {
  try {
    const result = await pool.query("SELECT current_database() AS db");

    console.log("Connected to database:", result.rows[0].db);

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.log("Database connection error:", err.message);
  }
}

startServer();