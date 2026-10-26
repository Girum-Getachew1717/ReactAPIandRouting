import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load server/.env (simple parser — no extra dependency)
try {
  const envText = readFileSync(join(__dirname, ".env"), "utf-8");
  for (const line of envText.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
} catch {
  // .env optional
}

const productsFallback = JSON.parse(
  readFileSync(join(__dirname, "data", "products.json"), "utf-8")
);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Set USE_MYSQL=true in server/.env when MAMP MySQL is running
const useMysql = process.env.USE_MYSQL === "true";

function dbConfig() {
  return {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "root",
    database: process.env.DB_NAME || "apple",
  };
}

let pool = null;

async function getPool() {
  if (!pool) {
    pool = mysql.createPool(dbConfig());
  }
  return pool;
}

async function getMysqlProducts() {
  const db = await getPool();
  const [rows] = await db.query("SELECT * FROM Products");
  return rows;
}

async function getMysqlProduct(pid) {
  const db = await getPool();
  const [rows] = await db.query(
    "SELECT * FROM Products WHERE product_id = ? OR product_url = ? LIMIT 1",
    [pid, pid]
  );
  return rows[0] || null;
}

app.get("/iphones", async (_req, res) => {
  try {
    if (useMysql) {
      const products = await getMysqlProducts();
      return res.json({ products });
    }
    res.json({ products: productsFallback });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

app.get("/iphones/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    let product = null;

    if (useMysql) {
      product = await getMysqlProduct(pid);
    } else {
      product = productsFallback.find(
        (p) =>
          String(p.product_id) === String(pid) || p.product_url === pid
      );
    }

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json({ product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

app.listen(PORT, () => {
  console.log(`Apple products API running on http://localhost:${PORT}`);
  console.log(
    useMysql
      ? "Using MySQL database"
      : "Using JSON fallback (set USE_MYSQL=true after MySQL is ready)"
  );
});
