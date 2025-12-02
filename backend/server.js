const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const SECRET = "123456789";

const app = express();
app.use(cors());
app.use(express.json());

// Conectar SQLite
const db = new sqlite3.Database("./database.db");

// Crear tabla de productos
db.run(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    stock INTEGER NOT NULL
  )
`);

// Crear tabla de usuarios
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  )
`);


// ===============================
// 🔐 MIDDLEWARE DE AUTENTICACIÓN
// ===============================
function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader)
    return res.status(401).json({ error: "Token requerido" });

  const token = authHeader.split(" ")[1];

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Token inválido" });
    req.user = user;
    next();
  });
}


// ===============================
// 📌 RUTAS PROTEGIDAS
// ===============================

// Obtener productos
app.get("/products", verifyToken, (req, res) => {
  db.all("SELECT * FROM products", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Crear producto
app.post("/products", verifyToken, (req, res) => {
  const { name, price, stock } = req.body;

  db.run(
    "INSERT INTO products (name, price, stock) VALUES (?, ?, ?)",
    [name, price, stock],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, name, price, stock });
    }
  );
});

// Actualizar producto
app.put("/products/:id", verifyToken, (req, res) => {
  const { name, price, stock } = req.body;
  const { id } = req.params;

  db.run(
    "UPDATE products SET name=?, price=?, stock=? WHERE id=?",
    [name, price, stock, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      if (this.changes === 0)
        return res.status(404).json({ error: "Producto no encontrado" });

      res.json({ updated: this.changes });
    }
  );
});

// Eliminar producto (corregido!)
app.delete("/products/:id", verifyToken, (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM products WHERE id=?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });

    if (this.changes === 0)
      return res.status(404).json({ error: "Producto no encontrado" });

    res.json({ message: "Producto eliminado correctamente" });
  });
});


// ===============================
// 👤 AUTENTICACIÓN
// ===============================

// Registrar usuario
app.post("/register", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "Datos incompletos" });

  const hash = bcrypt.hashSync(password, 10);

  db.run(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, hash],
    function (err) {
      if (err) return res.status(500).json({ error: "Usuario ya existe" });
      res.json({ id: this.lastID, email });
    }
  );
});

// Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.get("SELECT * FROM users WHERE email=?", [email], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(400).json({ error: "Usuario no existe" });

    const isValid = bcrypt.compareSync(password, user.password);
    if (!isValid) return res.status(401).json({ error: "Credenciales inválidas" });

    const token = jwt.sign({ id: user.id, email: user.email }, SECRET, {
      expiresIn: "2h",
    });

    res.json({ token });
  });
});


app.listen(3001, () =>
  console.log("Backend corriendo en http://localhost:3001")
);

app.post("/products", verifyToken, (req, res) => {
  const { name, price, stock } = req.body;

  // Validación
  if (!name || price === undefined || stock === undefined) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }

  if (name.trim() === "" || price === "" || stock === "") {
    return res.status(400).json({ error: "No se permiten campos vacíos" });
  }

  db.run(
    "INSERT INTO products (name, price, stock) VALUES (?, ?, ?)",
    [name, price, stock],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID, name, price, stock });
    }
  );
});
