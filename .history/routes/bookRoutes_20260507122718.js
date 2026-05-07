const router = require("express").Router();

const getbookController = require("../controllers/bookController");

// Home page: afficher seulement 3 books
router.get("/", getbookController.getHomeBooks);

// OurBooks page: afficher tous les books
router.get("/ourbooks", getbookController.getAllBooks);
// router.get("/one", getbookController.getOneBooks);
module.exports = router;
