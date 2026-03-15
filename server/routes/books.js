const router = require("express").Router();
const Book = require("../models/Book");


// ⭐ ADMIN CHECK
const checkAdmin = (req, res, next) => {
  const user = req.body.user;

  if (!user || user.role !== "admin")
    return res.status(403).json({ error: "Admin only" });

  next();
};


// ================= GET ALL BOOKS =================
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).send("Error fetching books");
  }
});


router.post("/", async (req, res) => {
  try {
    console.log("BOOK DATA:", req.body);

    const book = await Book.create(req.body);
    res.json(book);

  } catch (err) {
    console.log("ADD BOOK ERROR:", err);
    res.status(500).send("Error adding book");
  }
});


// ================= DELETE BOOK =================
router.delete("/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ msg: "Book deleted successfully" });
  } catch (err) {
    res.status(500).send("Error deleting book");
  }
});


// ================= UPDATE BOOK =================
router.put("/:id", async (req, res) => {
  try {
    const updated = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).send("Error updating book");
  }
});


// ================= ADD SAMPLE BOOKS =================
router.get("/seed", async (req, res) => {
  try {
    await Book.deleteMany();

    await Book.insertMany([
      {
        title: "Special Libraries",
        author: "John Smith",
        price: 499,
        description: "Learn React from beginner to advanced.",
        image: "https://covers.openlibrary.org/b/id/10958305-L.jpg"
      }
    ]);

    res.send("✅ Sample books inserted successfully");
  } catch (err) {
    res.status(500).send("Error inserting books");
  }
});

module.exports = router;