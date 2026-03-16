import Book from "../models/Book.js";
import express from "express";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const newBook = await Book.create(req.body);
    console.log(newBook);
    res.status(201).json(newBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const books = await Book.find({});
    console.log(books);
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const book = await Book.findById(id);
    console.log(book);
    res.status(200).json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const updatedBook = await Book.findByIdAndUpdate(id, req.body);
    console.log(updatedBook);
    res.status(201).json(updatedBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deletedBook = await Book.findByIdAndDelete(id);
    if(!deletedBook){
        res.status(404).json({message:`Book with ${id} is not found`})
    }else{
    console.log(deletedBook);
   // res.status(200).json(deletedBook);
    res.status(200).json({message:"Book deleted successfully"});
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;



