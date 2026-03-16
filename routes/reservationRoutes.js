const express = require("express");
const router = express.Router();
const reservationController = require("../controllers/reservationControllers");
const { requireAuth } = require("../middlewares/authMiddleware");

router.get("/:id/reservations", requireAuth, reservationController.getReservationsByCatway);
router.get("/:id/reservations/:idReservation", requireAuth, reservationController.getReservationById);
router.post("/:id/reservations", requireAuth, reservationController.createReservation);
router.put("/:id/reservations/:idReservation", requireAuth, reservationController.updateReservation);
router.delete("/:id/reservations/:idReservation", requireAuth, reservationController.deleteReservation);

module.exports = router;