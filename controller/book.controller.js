const Book = require("../model/book.model");

const createItem = async (req, res) => {
  try {
    const { name, category, title, image, price } = req.body;

    if (!name || !category || !title || !image || !price || !req.file) {
      return res
        .status(400)
        .json({ error: "All fields are required including PDF file" });
    }

    const newItem = new Book({
      name,
      category,
      title,
      image,
      pdf: `/uploads/${req.file.filename}`,
      price: parseFloat(price),
    });

    await newItem.save();
    res
      .status(201)
      .json({ message: "Book created successfully", book: newItem });
  } catch (error) {
    res.status(500).json({ error: "Server error", details: error.message });
  }
};
const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: "Server error", details: error.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    const deletedBook = await Book.findByIdAndDelete(bookId);

    if (!deletedBook) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.status(200).json({ message: "Book deleted successfully", book: deletedBook });
  } catch (error) {
    res.status(500).json({ error: "Server error", details: error.message });
  }
};
module.exports = { createItem,getBooks ,deleteBook };
