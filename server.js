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




const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

/* ================= DB CONNECTION ================= */
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Mohan@180223",
  database: "secure_vault_db",
});

/* ================= HEALTH ================= */
app.get("/", (req, res) => {
  res.send("PassHub Server Running");
});

/* ================= LOGIN ================= */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "Mohan@180223" && password === "Mohan@180223") {
    return res.json({ success: true });
  }

  res.status(401).json({ message: "Invalid credentials" });
});

/* ================= CREATE ================= */
app.post("/vault", (req, res) => {
  const d = req.body;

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
      d.title || null,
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
        console.error(err);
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
      if (err) return res.status(500).json({ message: "Fetch failed" });
      res.json(rows);
    }
  );
});

/* ================= UPDATE ================= */
app.put("/vault/:id", (req, res) => {
  const d = req.body;

  const sql = `
    UPDATE vault_items
    SET title=?, username=?, password=?, primary_link=?,
        client_name=?, system_name=?, payload=?, remarks=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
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
      if (err) return res.status(500).json({ message: "Update failed" });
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
      if (err) return res.status(500).json({ message: "Delete failed" });
      res.json({ success: true });
    }
  );
});

/* ================= START ================= */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
