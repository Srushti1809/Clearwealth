import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("clearwealth.db");

// Initialize Database Schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    name TEXT,
    tax_profile TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS tax_updates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    summary TEXT,
    full_text TEXT,
    category TEXT,
    effective_date DATE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS learning_modules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT,
    xp_reward INTEGER,
    category TEXT
  );

  CREATE TABLE IF NOT EXISTS expert_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    expert_name TEXT,
    status TEXT,
    scheduled_at DATETIME,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  -- Seed Data
  INSERT OR IGNORE INTO learning_modules (title, content, xp_reward, category) VALUES 
  ('Magic of Compounding', 'Learn how small investments grow over time.', 50, 'Investing'),
  ('Tax Saving 101', 'Basics of 80C, 80D and more.', 40, 'Tax'),
  ('Budgeting for Millennials', 'The 50/30/20 rule explained.', 30, 'Budgeting');

  INSERT OR IGNORE INTO tax_updates (title, summary, full_text, category, effective_date) VALUES 
  ('Budget 2024: New Regime Default', 'Standard deduction increased to ₹75,000.', '...', 'Income Tax', '2024-04-01'),
  ('TCS on Foreign Remittance', 'New thresholds for LRS transactions.', '...', 'International', '2023-10-01');
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/tax-updates", (req, res) => {
    const updates = db.prepare("SELECT * FROM tax_updates ORDER BY created_at DESC LIMIT 5").all();
    res.json(updates);
  });

  app.get("/api/learning", (req, res) => {
    const modules = db.prepare("SELECT * FROM learning_modules").all();
    res.json(modules);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
