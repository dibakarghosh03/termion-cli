import express from "express";
import dotenv from "dotenv";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";
import cors from "cors";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

app.get("/device", async (req, res) => {
  const { user_code } = req.query;
  res.redirect(`${process.env.CLIENT_URL}/device?user_code=${user_code}`);
});

app.listen(process.env.PORT, () => {
  console.log(`Application running on port: ${process.env.PORT}`);
});
