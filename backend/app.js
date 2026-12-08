import express from "express";
import cors from "cors";
import booksRoute from "./routes/booksRoute.js";

const app = express();
app.disable("x-powered-by");
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "16kb" }));

app.get(["/", "/health"], (_req, res) => res.json({ status: "ok" }));
app.use("/books", booksRoute);
app.use((_req, res) => res.status(404).json({ message: "Endpoint not found." }));

app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON request." });
  }
  if (error.type === "entity.too.large") {
    return res.status(413).json({ message: "Request body is too large." });
  }
  console.error("Book API error:", error.name);
  return res.status(500).json({ message: "The catalog is unavailable. Try again shortly." });
});

export default app;