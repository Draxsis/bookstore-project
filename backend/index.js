import "dotenv/config";
import mongoose from "mongoose";
import app from "./app.js";

const uri = process.env.MONGODB_URI || process.env.mongoDBURL;
const port = process.env.PORT || 5000;
const host = process.env.HOST || "127.0.0.1";

try {
  if (!uri) throw new Error("Missing database configuration");
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  app.listen(port, host, () => console.log(`Folio API listening at http://${host}:${port}`));
} catch {
  console.error("Could not start Folio. Check MONGODB_URI and database connectivity.");
  process.exitCode = 1;
}
