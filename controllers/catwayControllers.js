const Catway = require("../models/catway");

/**
 * Récupère la liste de tous les catways triés par numéro croissant.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function getAllCatways(req, res) {
  try {
    const catways = await Catway.find().sort({ catwayNumber: 1 });
    return res.json(catways);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la récupération des catways");
  }
}

/**
 * Récupère un catway à partir de son numéro.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.params - Paramètres de route.
 * @param {string} req.params.id - Numéro du catway recherché.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function getCatwayById(req, res) {
  try {
    const catwayNumber = Number(req.params.id);

    const catway = await Catway.findOne({ catwayNumber });

    if (!catway) {
      return res.status(404).send("Catway introuvable");
    }

    return res.json(catway);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la récupération du catway");
  }
}

/**
 * Crée un nouveau catway.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.body - Corps de la requête.
 * @param {number|string} req.body.catwayNumber - Numéro du catway.
 * @param {string} req.body.catwayType - Type du catway.
 * @param {string} req.body.catwayState - État du catway.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function createCatway(req, res) {
  try {
    const { catwayNumber, catwayType, catwayState } = req.body;

    if (catwayNumber === undefined || !catwayType || !catwayState) {
      return res.status(400).send("Tous les champs sont requis");
    }

    const existingCatway = await Catway.findOne({
      catwayNumber: Number(catwayNumber),
    });

    if (existingCatway) {
      return res.status(409).send("Ce catway existe déjà");
    }

    const newCatway = new Catway({
      catwayNumber: Number(catwayNumber),
      catwayType: catwayType.trim(),
      catwayState: catwayState.trim(),
    });

    await newCatway.save();
    return res.status(201).json(newCatway);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la création du catway");
  }
}

/**
 * Met à jour uniquement l'état d'un catway existant.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.params - Paramètres de route.
 * @param {string} req.params.id - Numéro du catway à modifier.
 * @param {Object} req.body - Corps de la requête.
 * @param {string} req.body.catwayState - Nouvel état du catway.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function updateCatway(req, res) {
  try {
    const catwayNumber = Number(req.params.id);
    const { catwayState } = req.body;

    const updatedCatway = await Catway.findOneAndUpdate(
      { catwayNumber },
      { catwayState },
      { new: true }
    );

    if (!updatedCatway) {
      return res.status(404).send("Catway introuvable");
    }

    return res.json(updatedCatway);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la mise à jour du catway");
  }
}

/**
 * Supprime un catway à partir de son numéro.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.params - Paramètres de route.
 * @param {string} req.params.id - Numéro du catway à supprimer.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function deleteCatway(req, res) {
  try {
    const catwayNumber = Number(req.params.id);

    const deletedCatway = await Catway.findOneAndDelete({ catwayNumber });

    if (!deletedCatway) {
      return res.status(404).send("Catway introuvable");
    }

    return res.send("Catway supprimé avec succès");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la suppression du catway");
  }
}

module.exports = {
  getAllCatways,
  getCatwayById,
  createCatway,
  updateCatway,
  deleteCatway,
};