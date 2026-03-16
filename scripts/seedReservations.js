require("dotenv").config();

const mongoose = require("mongoose");
const Reservations = require("../models/reservations");
const reservations = require("../reservations.json");

async function seedReservations() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connecté");

    await Reservations.deleteMany({});
    console.log("Anciennes réservations supprimées");

    await Reservations.insertMany(reservations);
    console.log("Réservations importées avec succès");

    process.exit();
  } catch (error) {
    console.error("Erreur lors de l'import des réservations :", error.message);
    process.exit(1);
  }
}

seedReservations();