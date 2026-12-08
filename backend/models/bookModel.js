import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    author: { type: String, required: true, trim: true, maxlength: 120 },
    // Keep the existing MongoDB field type for records already in the catalog.
    publishYear: { type: String, required: true },
    genre: { type: String, trim: true, maxlength: 40 },
    description: { type: String, trim: true, maxlength: 1000 },
  },
  { timestamps: true }
);

export const Book = mongoose.model("Book", bookSchema);