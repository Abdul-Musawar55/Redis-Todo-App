import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import todoRoutes from "./routes/todoRoutes.js";
import { connectRedis } from "./config/redis.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err));

await connectRedis();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(`Server running on ${PORT}`);
});