import pool from "../config/db.js";

const createUserTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS users (
    id         SERIAL        PRIMARY KEY,
    name       VARCHAR (100) NOT NULL,
    email      VARCHAR (100) UNIQUE NOT NULL,
    created_at TIMESTAMP     DEFAULT NOW()
);
    `;
  try {
    pool.query(query);
    console.log("Users table susccessfully created (if not exists)");
  } catch (error) {
    console.log("Error creating users table: ", error);
  }
};

export default createUserTable;
