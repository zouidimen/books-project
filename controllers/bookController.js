const Book = require("../models/bookModel");

exports.getHomeBooks = async (req, res) => {
  try {
    const results = await Book.find({}).limit(3);
     console.log("home books :", results);
    res.render("index", { results });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    const results = await Book.find({});
    console.log("all books :", results);
    res.render("ourbooks", { results });
  } catch (err) {
    res.status(500).send(err.message);
  }
};
