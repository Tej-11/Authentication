import jwt from "jsonwebtoken";
import { USERS } from "./db.js";

export function authenticateToken(req, res, next) {
  console.log("Checking the authentication");
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }

    req.user = decoded;
    next();
  });
}

export function authorizeAdmin(req, res, next) {
  const user = USERS.find((u) => u.id === req.user?.sub);

  if (!user || user.role !== "admin") {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }
  next();
}
