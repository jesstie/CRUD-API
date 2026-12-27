import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Middlewares
app.use(express.json());
app.use(cors());

// Routes

// Error handling middleware

// Testing POSTGRES connection
app.get("/", async (req, res) => {
  const result = await pool.query("SELECT current_database()");
  res.send(`The database name is: ${result.rows[0].current_database}`);
});

// App testing
app.get("/hello", (req, res) => {
  res.send("Hello World!");
});

// Server running
app.listen(port, () => {
  console.log(`CRUD API is running on port: ${port}`);
});
