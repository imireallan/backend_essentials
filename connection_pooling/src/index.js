const express = require("express");
const { Pool, Client } = require("pg");
const app = express();

const dbConfig = {
  host: "localhost",
  port: 5432,
  user: "admin",
  password: "pass@word1",
  database: "pooling_test",
};

// Initialize the Pool once
const pool = new Pool(dbConfig);

app.get("/pooled", async (req, res) => {
  const start = performance.now();

  // pool.query automatically acquires, uses, and releases a client
  const results = await pool.query("SELECT * FROM employees");

  const end = performance.now();
  res.send({
    time: `${(end - start).toFixed(2)}ms`,
    method: "pooled",
    count: results.rowCount,
  });
});

app.get("/unpooled", async (req, res) => {
  const start = performance.now();

  const client = new Client(dbConfig);
  await client.connect();
  const results = await client.query("SELECT * FROM employees");
  await client.end(); // Must close it manually!

  const end = performance.now();
  res.send({
    time: `${(end - start).toFixed(2)}ms`,
    method: "unpooled",
    count: results.rowCount,
  });
});

const server = app.listen(9000, () => console.log("listening on port 9000"));

const gracefulShutdown = async () => {
  console.log("\nShutting down gracefully...");
  
  server.close(async () => {
    console.log("Express server closed.");
    
    try {
      await pool.end();
      console.log("Database pool has ended.");
      process.exit(0);
    } catch (err) {
      console.error("Error during pool shutdown", err);
      process.exit(1);
    }
  });
};

process.on("SIGINT", gracefulShutdown);  // Triggered by Ctrl+C
