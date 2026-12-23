import express from 'express';

import cors from 'cors';
import dotenv from 'dotenv';
import helmet from "helmet"
import morgan from "morgan"
import rateLimit from "express-rate-limit"

const app = express();
dotenv.config();
app.use(helmet())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"))
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }))
app.get('/', (req, res) => {
    res.json({
        succes:true,
        message:"RentspaceBD server is running"

    })
})

export default app;