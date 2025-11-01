import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import quotesRoutes from "./routes/quotesRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api", quotesRoutes);

export default app;
