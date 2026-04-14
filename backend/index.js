import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import { authenticateToken, authorizeAdmin } from "./auth.js";
import {
  homeHandler,
  getUsersHandler,
  loginHandler,
  refreshTokenHandler,
  signupHandler,
  modifyUserHandler,
} from "./handlers.js";

dotenv.config();

export const app = express();
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Protected route
app.get("/", authenticateToken, homeHandler);

// Unprotected routes
app.get("/users", getUsersHandler);
app.post("/login", loginHandler);
app.post("/refresh", refreshTokenHandler);
app.post("/signup", signupHandler);

// Admin-only route
app.put("/modifyuser", authenticateToken, authorizeAdmin, modifyUserHandler);

app.listen(3000, () => console.log("Server running on port 3000"));
