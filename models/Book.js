import mongoose from "mongoose";
import { Schema } from "mongoose";

const bookSchema = new Schema({
  title: {
    type: String,
    required: [true, "title is required"],
  },
  author: {
    type: String,
    required: [true, "author is required"],
  },
  isbn: {
    type: String,
    unique: true,
  },
  publishedDate: Date,

  inStock: {
    type: Boolean,
    default: true,
  },
});

const Book = mongoose.model("Book", bookSchema);

export default Book;
