import jwt from "jsonwebtoken";
import { USERS } from "./db.js";

export function homeHandler(req, res) {
  res.json({ message: "Hello World!", user: req.user });
}

export function getUsersHandler(req, res) {
  res.json({ users: USERS });
}

export function loginHandler(req, res) {
  const { username, password } = req.body;

  // DB Checking
  const user = USERS.find(
    (u) => u.username === username && u.password === password,
  );

  // If user not present in out database
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const payload = { sub: user.id, role: user.role };

  // Issuer new access Token
  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });

  // Issue new refresh token
  const refreshToken = jwt.sign(payload, process.env.REFRESH_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.json({ accessToken });
}

export async function refreshTokenHandler(req, res) {
  const token = req.cookies?.refreshToken;

  if (!token) {
    return res.status(401).json({ message: "Refresh token missing" });
  }

  jwt.verify(token, process.env.REFRESH_SECRET, async (err, decoded) => {
    if (err) {
      return res
        .status(403)
        .json({ message: "Invalid or expired refresh token" });
    }

    // Additional checks (e.g., token version) happen here

    const newAccessToken = jwt.sign(
      { sub: decoded.sub, role: decoded.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" },
    );

    // A new refresh token will also be generated here if using rotation

    return res.json({ accessToken: newAccessToken });
  });
}

export function signupHandler(req, res) {
  const { username, password } = req.body;
  console.log("username ", username, "password ", password);

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  if (USERS.find((u) => u.username === username)) {
    return res.status(409).json({ message: "Username already exists" });
  }

  const newUser = {
    id: String(USERS.length + 1),
    username,
    password,
    role: "user",
  };
  USERS.push(newUser);

  const payload = { sub: newUser.id, role: newUser.role };

  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });
  const refreshToken = jwt.sign(payload, process.env.REFRESH_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(201).json({ accessToken });
}

export function modifyUserHandler(req, res) {
  const { userId, role } = req.body;

  if (!userId || !role) {
    return res.status(400).json({ message: "userId and role are required" });
  }

  const user = USERS.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.role = role;
  return res.json({ message: "User role updated", user: { id: user.id, username: user.username, role: user.role } });
}
