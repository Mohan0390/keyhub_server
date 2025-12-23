const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

// Load environment variables in development
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

/* ================= DB CONNECTION ================= */
const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "Mohan@180223",
  database: process.env.DB_NAME || "secure_vault_db",
});

/* ================= HEALTH ================= */
app.get("/", (req, res) => {
  res.send("PassHub Server Running");
});

/* ================= LOGIN ================= */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username === (process.env.ADMIN_USER || "Mohan@180223") &&
    password === (process.env.ADMIN_PASS || "Mohan@180223")
  ) {
    return res.json({ success: true });
  }

  res.status(401).json({ message: "Invalid credentials" });
});

/* ================= CREATE ================= */
app.post("/vault", (req, res) => {
  const d = req.body;

  // For SAP, use client_name as title if title is not provided
  const titleValue = d.title || (d.category === 'SAP' ? d.client_name : null) || '';

  const sql = `
    INSERT INTO vault_items
    (category, title, username, password, primary_link,
     client_name, system_name, payload, remarks)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      d.category,
      titleValue,
      d.username || null,
      d.password || null,
      d.primary_link || null,
      d.client_name || null,
      d.system_name || null,
      d.payload || null,
      d.remarks || null,
    ],
    (err) => {
      if (err) {
        console.error("Insert error:", err);
        return res.status(500).json({ message: "Insert failed" });
      }
      res.json({ success: true });
    }
  );
});

/* ================= READ ================= */
app.get("/vault/:category", (req, res) => {
  db.query(
    "SELECT * FROM vault_items WHERE category=? ORDER BY id DESC",
    [req.params.category],
    (err, rows) => {
      if (err) {
        console.error("Fetch error:", err);
        return res.status(500).json({ message: "Fetch failed" });
      }
      res.json(rows);
    }
  );
});

/* ================= UPDATE ================= */
app.put("/vault/:id", (req, res) => {
  const d = req.body;

  const sql = `
    UPDATE vault_items
    SET category=?, title=?, username=?, password=?, primary_link=?,
        client_name=?, system_name=?, payload=?, remarks=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      d.category || null,
      d.title || null,
      d.username || null,
      d.password || null,
      d.primary_link || null,
      d.client_name || null,
      d.system_name || null,
      d.payload || null,
      d.remarks || null,
      req.params.id,
    ],
    (err) => {
      if (err) {
        console.error("Update error:", err);
        return res.status(500).json({ message: "Update failed" });
      }
      res.json({ success: true });
    }
  );
});

/* ================= DELETE ================= */
app.delete("/vault/:id", (req, res) => {
  db.query(
    "DELETE FROM vault_items WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) {
        console.error("Delete error:", err);
        return res.status(500).json({ message: "Delete failed" });
      }
      res.json({ success: true });
    }
  );
});

/* ================= START ================= */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
