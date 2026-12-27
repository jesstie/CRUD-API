import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";
import errorHandling from "./middlewares/errorHandling.js";
import createUserTable from "./data/createUserTable.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/v1", userRoutes);

// Error handling middleware
app.use(errorHandling);

// Create users table
createUserTable();

// Testing POSTGRES connection
app.get("/", async (req, res) => {
  const result = await pool.query("SELECT current_database()");
  res.send(`The database name is: ${result.rows[0].current_database}`);
});

// App testing
// app.get("/hello", (req, res) => {
//   res.send("Hello World!");
// });

// Server running
app.listen(port, () => {
  console.log(`CRUD API is running on http://localhost:${port}`);
});
