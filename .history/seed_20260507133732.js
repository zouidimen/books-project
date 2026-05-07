const mongoose = require("mongoose");
const Book = require("./models/bookModel");

const connectDb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/libary");
    console.log("mongodb connected");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

const seedBooks = async () => {
  try {
    await connectDb();

    // Vérifier si des livres existent déjà
    const existingBooks = await Book.find({});
    if (existingBooks.length > 0) {
      console.log("Des livres existent déjà dans la base de données");
      return;
    }

    // Ajouter des livres d'exemple
    const books = [
      {
        _id: "1",
        title: "Le Petit Prince",
        description: "Un conte philosophique pour enfants et adultes",
        price: 15.99,
        author: "Antoine de Saint-Exupéry",
        image: "petit-prince.jpg"
      },
      {
        _id: "2",
        title: "1984",
        description: "Un roman dystopique sur la surveillance et le totalitarisme",
        price: 12.50,
        author: "George Orwell",
        image: "1984.jpg"
      },
      {
        _id: "3",
        title: "Harry Potter à l'école des sorciers",
        description: "Le premier tome des aventures du jeune sorcier",
        price: 18.99,
        author: "J.K. Rowling",
        image: "harry-potter.jpg"
      },
      {
        _id: "4",
        title: "Les Misérables",
        description: "Une épopée sur la justice sociale et la rédemption",
        price: 25.00,
        author: "Victor Hugo",
        image: "les-miserables.jpg"
      },
      {
        _id: "5",
        title: "Le Seigneur des Anneaux",
        description: "Une trilogie fantastique épique",
        price: 35.99,
        author: "J.R.R. Tolkien",
        image: "seigneur-anneaux.jpg"
      }
    ];

    await Book.insertMany(books);
    console.log("Livres ajoutés avec succès !");

  } catch (err) {
    console.log("Erreur lors de l'ajout des livres :", err);
  } finally {
    mongoose.connection.close();
  }
};

seedBooks();