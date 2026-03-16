const express = require("express");
const router = express.Router();
const catwayController = require("../controllers/catwayControllers");
const { requireAuth } = require("../middlewares/authMiddleware");

router.get("/", requireAuth, catwayController.getAllCatways);
router.get("/:id", requireAuth, catwayController.getCatwayById);
router.post("/", requireAuth, catwayController.createCatway);
router.put("/:id", requireAuth, catwayController.updateCatway);
router.delete("/:id", requireAuth, catwayController.deleteCatway);

module.exports = router;