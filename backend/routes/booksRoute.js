import express from "express";
import mongoose from "mongoose";
import { Book } from "../models/bookModel.js";

const router = express.Router();
const limits = { title: 160, author: 120, genre: 40, description: 1000 };

function validate(input, partial) {
  const fields = {};
  for (const [field, maxLength] of Object.entries(limits)) {
    const value = input?.[field];
    const required = field === "title" || field === "author";
    if (value === undefined && (partial || !required)) continue;
    if (typeof value !== "string" || value.trim().length > maxLength || (required && !value.trim())) {
      return { message: `Enter a valid ${field} (up to ${maxLength} characters).` };
    }
    fields[field] = value.trim();
  }

  if (!partial || input?.publishYear !== undefined) {
    const value = input?.publishYear;
    const year = typeof value === "number" || typeof value === "string" ? String(value).trim() : "";
    if (!/^\d{1,4}$/.test(year) || Number(year) < 1) {
      return { message: "Enter a publication year between 1 and 9999." };
    }
    fields.publishYear = String(Number(year));
  }

  return Object.keys(fields).length ? { fields } : { message: "Provide at least one book field." };
}

function handle(action) {
  return (req, res, next) => Promise.resolve(action(req, res)).catch(next);
}

function missing(res) {
  return res.status(404).json({ message: "Book not found." });
}

router.param("id", (_req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) return res.status(400).json({ message: "Invalid book ID." });
  next();
});

router.get("/", handle(async (_req, res) => {
  const data = await Book.find().sort({ createdAt: -1, _id: -1 });
  res.json({ count: data.length, data });
}));

router.post("/", handle(async (req, res) => {
  const { fields, message } = validate(req.body, false);
  if (message) return res.status(400).json({ message });
  res.status(201).json(await Book.create(fields));
}));

router.get("/:id", handle(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return missing(res);
  res.json({ book });
}));

router.put("/:id", handle(async (req, res) => {
  const { fields, message } = validate(req.body, true);
  if (message) return res.status(400).json({ message });
  const result = await Book.findByIdAndUpdate(req.params.id, { $set: fields }, { runValidators: true });
  if (!result) return missing(res);
  res.json({ message: "Book updated successfully." });
}));

router.delete("/:id", handle(async (req, res) => {
  const result = await Book.findByIdAndDelete(req.params.id);
  if (!result) return missing(res);
  res.json({ message: "Book deleted successfully." });
}));

export default router;