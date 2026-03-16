const Catway = require("../models/catway");
const Reservations = require("../models/reservations");

/**
 * Récupère toutes les réservations associées à un catway donné.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.params - Paramètres de route.
 * @param {string} req.params.id - Numéro du catway concerné.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function getReservationsByCatway(req, res) {
  try {
    const catwayNumber = Number(req.params.id);

    const reservations = await Reservations.find({ catwayNumber }).sort({
      startDate: 1,
    });

    return res.json(reservations);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .send("Erreur lors de la récupération des réservations du catway");
  }
}

/**
 * Récupère une réservation précise pour un catway donné.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.params - Paramètres de route.
 * @param {string} req.params.id - Numéro du catway.
 * @param {string} req.params.idReservation - Identifiant MongoDB de la réservation.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function getReservationById(req, res) {
  try {
    const catwayNumber = Number(req.params.id);
    const reservationId = req.params.idReservation;

    const reservation = await Reservations.findOne({
      _id: reservationId,
      catwayNumber,
    });

    if (!reservation) {
      return res.status(404).send("Réservation introuvable");
    }

    return res.json(reservation);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la récupération de la réservation");
  }
}

/**
 * Crée une nouvelle réservation pour un catway existant.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.params - Paramètres de route.
 * @param {string} req.params.id - Numéro du catway.
 * @param {Object} req.body - Corps de la requête.
 * @param {string} req.body.clientName - Nom du client.
 * @param {string} req.body.boatName - Nom du bateau.
 * @param {string|Date} req.body.startDate - Date de début de réservation.
 * @param {string|Date} req.body.endDate - Date de fin de réservation.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function createReservation(req, res) {
  try {
    const catwayNumber = Number(req.params.id);
    const { clientName, boatName, startDate, endDate } = req.body;

    const catway = await Catway.findOne({ catwayNumber });
    if (!catway) {
      return res.status(404).send("Catway introuvable");
    }

    if (!clientName || !boatName || !startDate || !endDate) {
      return res.status(400).send("Tous les champs sont requis");
    }

    if (new Date(endDate) <= new Date(startDate)) {
      return res
        .status(400)
        .send("La date de fin doit être postérieure à la date de début");
    }

    const newReservation = new Reservations({
      catwayNumber,
      clientName: clientName.trim(),
      boatName: boatName.trim(),
      startDate,
      endDate,
    });

    await newReservation.save();
    return res.status(201).json(newReservation);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la création de la réservation");
  }
}

/**
 * Met à jour une réservation existante pour un catway donné.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.params - Paramètres de route.
 * @param {string} req.params.id - Numéro du catway.
 * @param {string} req.params.idReservation - Identifiant MongoDB de la réservation.
 * @param {Object} req.body - Corps de la requête.
 * @param {string} [req.body.clientName] - Nouveau nom du client.
 * @param {string} [req.body.boatName] - Nouveau nom du bateau.
 * @param {string|Date} [req.body.startDate] - Nouvelle date de début.
 * @param {string|Date} [req.body.endDate] - Nouvelle date de fin.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function updateReservation(req, res) {
  try {
    const catwayNumber = Number(req.params.id);
    const reservationId = req.params.idReservation;
    const { clientName, boatName, startDate, endDate } = req.body;

    if (startDate && endDate && new Date(endDate) <= new Date(startDate)) {
      return res
        .status(400)
        .send("La date de fin doit être postérieure à la date de début");
    }

    const updatedReservation = await Reservations.findOneAndUpdate(
      { _id: reservationId, catwayNumber },
      {
        clientName,
        boatName,
        startDate,
        endDate,
      },
      { new: true }
    );

    if (!updatedReservation) {
      return res.status(404).send("Réservation introuvable");
    }

    return res.json(updatedReservation);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la mise à jour de la réservation");
  }
}

/**
 * Supprime une réservation précise pour un catway donné.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.params - Paramètres de route.
 * @param {string} req.params.id - Numéro du catway.
 * @param {string} req.params.idReservation - Identifiant MongoDB de la réservation.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function deleteReservation(req, res) {
  try {
    const catwayNumber = Number(req.params.id);
    const reservationId = req.params.idReservation;

    const deletedReservation = await Reservations.findOneAndDelete({
      _id: reservationId,
      catwayNumber,
    });

    if (!deletedReservation) {
      return res.status(404).send("Réservation introuvable");
    }

    return res.send("Réservation supprimée avec succès");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la suppression de la réservation");
  }
}

module.exports = {
  getReservationsByCatway,
  getReservationById,
  createReservation,
  updateReservation,
  deleteReservation,
};