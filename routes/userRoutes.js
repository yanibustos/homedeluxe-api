const express = require("express");
const userController = require("../controllers/userController");
const requireRole = require("../middleware/requireRole");
const requireSelfOrRole = require("../middleware/requireSelfOrRole");
const router = express.Router();

router.get("/", requireRole("admin"), userController.index);
router.get("/create", requireRole("admin"), userController.create);
router.post("/", requireRole("admin"), userController.store);
router.get("/:id", requireSelfOrRole("id", "admin"), userController.show);
router.get("/edit/:id", requireSelfOrRole("id", "admin"), userController.edit);
router.patch("/:id", requireSelfOrRole("id", "admin"), userController.update);
router.delete("/:id", requireRole("admin"), userController.destroy);

module.exports = router;
