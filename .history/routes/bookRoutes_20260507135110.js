const router = require("express").Router();

const getbookController = require("../controllers/bookController");


router.get("/", getbookController.getHomeBooks);

// OurBooks page: afficher tous les books
router.get("/ourbooks", getbookController.getAllBooks);
// router.get("/one", getbookController.getOneBooks);
module.exports = router;
