import express from "express";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";

import userRoutes from "./routes/users.js";
import hostRoutes from "./routes/hosts.js";
import propertyRoutes from "./routes/properties.js";
import bookingRoutes from "./routes/bookings.js";
import reviewRoutes from "./routes/reviews.js";

dotenv.config();

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// ✅ Simple request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `${req.method} ${req.originalUrl} [${res.statusCode}] - ${duration}ms`
    );
  });
  next();
});

// ✅ Root route
app.get("/", (req, res) => {
  res.send("Booking API is running 🚀");
});

// ✅ LOGIN (supports both users and hosts)
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  // 🛑 Basic validation
  if (!username || !password) {
    return res
      .status(400)
      .json({ error: "Username and password are required" });
  }

  try {
    const user = await prisma.user.findUnique({ where: { username } });
    const host = await prisma.host.findUnique({ where: { username } });
    const account = user || host;

    if (!account || account.password !== password) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    if (!process.env.AUTH_SECRET_KEY) {
      console.error("❌ AUTH_SECRET_KEY missing from .env");
      return res.status(500).json({ error: "Server misconfiguration" });
    }

    const token = jwt.sign(
      { id: account.id, username: account.username },
      process.env.AUTH_SECRET_KEY,
      { expiresIn: "2h" }
    );

    res.status(200).json({ token });
  } catch (error) {
    console.error("❌ Login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
});

// ✅ Public + Protected routes (auth handled inside each route file)
app.use("/users", userRoutes);
app.use("/hosts", hostRoutes);
app.use("/properties", propertyRoutes);
app.use("/bookings", bookingRoutes);
app.use("/reviews", reviewRoutes);

// ✅ Global error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).json({
    error: "An internal server error occurred. Please check your request.",
  });
});

// ✅ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);
