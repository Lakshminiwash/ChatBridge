import express from "express";
import { signup, login, logout, getMe } from "../controllers/auth.controllers.js";

const router = express.Router();

// Naya user register karne ke liye
// api/auth/signup
router.post("/signup", signup);

// Existing user ko login karne ke liye
// api/auth/login
router.post("/login", login);

// User ko logout karke token blacklist karne ke liye
// api/auth/logout
router.get("/logout", logout);

// Currently logged-in user ki details lene ke liye
// api/auth/getMe
router.get("/getMe", getMe);

export default router;
