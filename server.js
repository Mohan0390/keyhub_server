// const express = require("express");
// const cors = require("cors");
// const mysql = require("mysql2");

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(express.json());

// /* ================= DB CONNECTION ================= */
// const db = mysql.createPool({
//   host: "localhost",
//   user: "root",
//   password: "Mohan@180223",
//   database: "secure_vault_db"
// });

// /* ================= HEALTH ================= */
// app.get("/", (req, res) => {
//   res.send("PassHub Server Running");
// });

// /* ================= LOGIN ================= */
// app.post("/login", (req, res) => {
//   const { username, password } = req.body;
//   if (username === "Mohan@180223" && password === "Mohan@180223") {
//     return res.json({ success: true });
//   }
//   res.status(401).json({ message: "Invalid credentials" });
// });

// /* ================= CREATE ================= */
// app.post("/vault", (req, res) => {
//   const d = req.body;

//   const sql = `
//     INSERT INTO vault_items
//     (category, title, username, password, primary_link,
//      client_name, system_name, payload, remarks)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     sql,
//     [
//       d.category,
//       d.title,
//       d.username,
//       d.password,
//       d.primary_link,
//       d.client_name || null,
//       d.system_name || null,
//       d.payload || null,
//       d.remarks || null
//     ],
//     err => {
//       if (err) {
//         console.error(err);
//         return res.status(500).json({ message: "Insert failed" });
//       }
//       res.json({ success: true });
//     }
//   );
// });

// /* ================= READ ================= */
// app.get("/vault/:category", (req, res) => {
//   db.query(
//     "SELECT * FROM vault_items WHERE category=? ORDER BY id DESC",
//     [req.params.category],
//     (err, rows) => {
//       if (err) return res.status(500).json({ message: "Fetch failed" });
//       res.json(rows);
//     }
//   );
// });

// /* ================= UPDATE ================= */
// app.put("/vault/:id", (req, res) => {
//   const d = req.body;

//   const sql = `
//     UPDATE vault_items
//     SET title=?, username=?, password=?, primary_link=?,
//         client_name=?, system_name=?, payload=?, remarks=?
//     WHERE id=?
//   `;

//   db.query(
//     sql,
//     [
//       d.title,
//       d.username,
//       d.password,
//       d.primary_link,
//       d.client_name,
//       d.system_name,
//       d.payload,
//       d.remarks,
//       req.params.id
//     ],
//     err => {
//       if (err) return res.status(500).json({ message: "Update failed" });
//       res.json({ success: true });
//     }
//   );
// });

// /* ================= DELETE ================= */
// app.delete("/vault/:id", (req, res) => {
//   db.query(
//     "DELETE FROM vault_items WHERE id=?",
//     [req.params.id],
//     err => {
//       if (err) return res.status(500).json({ message: "Delete failed" });
//       res.json({ success: true });
//     }
//   );
// });

// /* ================= START ================= */
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });




// const express = require("express");
// const cors = require("cors");
// const mysql = require("mysql2");

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(express.json());

// /* ================= DB CONNECTION ================= */
// const db = mysql.createPool({
//   host: "localhost",
//   user: "root",
//   password: "Mohan@180223",
//   database: "secure_vault_db",
// });

// /* ================= HEALTH ================= */
// app.get("/", (req, res) => {
//   res.send("PassHub Server Running");
// });

// /* ================= LOGIN ================= */
// app.post("/login", (req, res) => {
//   const { username, password } = req.body;

//   if (username === "Mohan@180223" && password === "Mohan@180223") {
//     return res.json({ success: true });
//   }

//   res.status(401).json({ message: "Invalid credentials" });
// });

// /* ================= CREATE ================= */
// app.post("/vault", (req, res) => {
//   const d = req.body;

//   const sql = `
//     INSERT INTO vault_items
//     (category, title, username, password, primary_link,
//      client_name, system_name, payload, remarks)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     sql,
//     [
//       d.category,
//       d.title || null,
//       d.username || null,
//       d.password || null,
//       d.primary_link || null,
//       d.client_name || null,
//       d.system_name || null,
//       d.payload || null,
//       d.remarks || null,
//     ],
//     (err) => {
//       if (err) {
//         console.error(err);
//         return res.status(500).json({ message: "Insert failed" });
//       }
//       res.json({ success: true });
//     }
//   );
// });

// /* ================= READ ================= */
// app.get("/vault/:category", (req, res) => {
//   db.query(
//     "SELECT * FROM vault_items WHERE category=? ORDER BY id DESC",
//     [req.params.category],
//     (err, rows) => {
//       if (err) return res.status(500).json({ message: "Fetch failed" });
//       res.json(rows);
//     }
//   );
// });

// /* ================= UPDATE ================= */
// app.put("/vault/:id", (req, res) => {
//   const d = req.body;

//   const sql = `
//     UPDATE vault_items
//     SET title=?, username=?, password=?, primary_link=?,
//         client_name=?, system_name=?, payload=?, remarks=?
//     WHERE id=?
//   `;

//   db.query(
//     sql,
//     [
//       d.title || null,
//       d.username || null,
//       d.password || null,
//       d.primary_link || null,
//       d.client_name || null,
//       d.system_name || null,
//       d.payload || null,
//       d.remarks || null,
//       req.params.id,
//     ],
//     (err) => {
//       if (err) return res.status(500).json({ message: "Update failed" });
//       res.json({ success: true });
//     }
//   );
// });

// /* ================= DELETE ================= */
// app.delete("/vault/:id", (req, res) => {
//   db.query(
//     "DELETE FROM vault_items WHERE id=?",
//     [req.params.id],
//     (err) => {
//       if (err) return res.status(500).json({ message: "Delete failed" });
//       res.json({ success: true });
//     }
//   );
// });

// /* ================= START ================= */
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });




const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

// Load .env ONLY for local development
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

/* ================= DATABASE CONNECTION ================= */
// IMPORTANT: Uses DATABASE_URL (Railway Postgres)
const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Test DB connection
db.connect()
  .then(() => console.log("✅ PostgreSQL connected"))
  .catch(err => console.error("❌ DB connection error:", err.message));

/* ================= HEALTH CHECK ================= */
app.get("/", (req, res) => {
  res.send("PassHub Server Running");
});

/* ================= LOGIN ================= */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username === process.env.ADMIN_USER &&
    password === process.env.ADMIN_PASS
  ) {
    return res.json({ success: true });
  }

  res.status(401).json({ message: "Invalid credentials" });
});

/* ================= CREATE ================= */
app.post("/vault", async (req, res) => {
  const d = req.body;

  const titleValue =
    d.title || (d.category === "SAP" ? d.client_name : "") || "";

  const sql = `
    INSERT INTO vault_items
    (category, title, username, password, primary_link,
     client_name, system_name, payload, remarks)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
  `;

  try {
    await db.query(sql, [
      d.category,
      titleValue,
      d.username || null,
      d.password || null,
      d.primary_link || null,
      d.client_name || null,
      d.system_name || null,
      d.payload || null,
      d.remarks || null
    ]);
    res.json({ success: true });
  } catch (err) {
    console.error("Insert error:", err.message);
    res.status(500).json({ message: "Insert failed" });
  }
});

/* ================= READ ================= */
app.get("/vault/:category", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM vault_items WHERE category=$1 ORDER BY id DESC",
      [req.params.category]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Fetch error:", err.message);
    res.status(500).json({ message: "Fetch failed" });
  }
});

/* ================= UPDATE ================= */
app.put("/vault/:id", async (req, res) => {
  const d = req.body;

  const sql = `
    UPDATE vault_items
    SET category=$1, title=$2, username=$3, password=$4, primary_link=$5,
        client_name=$6, system_name=$7, payload=$8, remarks=$9
    WHERE id=$10
  `;

  try {
    await db.query(sql, [
      d.category || null,
      d.title || null,
      d.username || null,
      d.password || null,
      d.primary_link || null,
      d.client_name || null,
      d.system_name || null,
      d.payload || null,
      d.remarks || null,
      req.params.id
    ]);
    res.json({ success: true });
  } catch (err) {
    console.error("Update error:", err.message);
    res.status(500).json({ message: "Update failed" });
  }
});

/* ================= DELETE ================= */
app.delete("/vault/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM vault_items WHERE id=$1", [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error("Delete error:", err.message);
    res.status(500).json({ message: "Delete failed" });
  }
});

/* ================= START SERVER ================= */
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
