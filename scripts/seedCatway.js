require("dotenv").config();

const mongoose = require("mongoose");
const Catway = require("../models/catway");
const catways = require("../catways.json");

async function seedCatways() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connecté");

    await Catway.deleteMany({});
    console.log("Anciens catways supprimés");

    await Catway.insertMany(catways);
    console.log("Catways importés avec succès");

    process.exit();
  } catch (error) {
    console.error("Erreur lors de l'import des catways :", error.message);
    process.exit(1);
  }
}

seedCatways();