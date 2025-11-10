import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  // ✅ For GET requests: 401, for others: 403
  if (!token) {
    if (req.method === "GET") {
      return res.status(401).json({ error: "Unauthorized: No token provided" });
    }
    return res.status(403).json({ error: "Forbidden: No token provided" });
  }

  jwt.verify(token, process.env.AUTH_SECRET_KEY, (err, user) => {
    if (err) {
      // Same rule applies on verification failure
      if (req.method === "GET") {
        return res.status(401).json({ error: "Unauthorized: Invalid token" });
      }
      return res.status(403).json({ error: "Forbidden: Invalid token" });
    }

    req.user = user;
    next();
  });
};
