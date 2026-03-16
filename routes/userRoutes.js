const express = require("express");
const router = express.Router();
const userController = require("../controllers/userControllers");
const { requireAuth } = require("../middlewares/authMiddleware");

router.get("/", requireAuth, userController.getAllUsers);
router.get("/:email", requireAuth, userController.getUserByEmail);
router.post("/", requireAuth, userController.createUser);
router.put("/:email", requireAuth, userController.updateUser);
router.delete("/:email", requireAuth, userController.deleteUser);

module.exports = router;