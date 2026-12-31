import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import { errorMiddleware } from "./utils/errorHandler.js";

const app = express();

// Frontend (alag port) se requests aur cookies allow karne ke liye
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true,
    })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRouter);

app.use(errorMiddleware);

export default app;
