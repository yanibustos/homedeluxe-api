const express = require("express");
const categoryController = require("../controllers/categoryController");
const router = express.Router();
const { expressjwt: checkJwt } = require("express-jwt");
const requireRole = require("../middleware/requireRole");
const requireAuth = checkJwt({ secret: process.env.JWT_SECRET, algorithms: ["HS256"] });
const requireAdmin = [requireAuth, requireRole("admin")];

router.get("/", categoryController.index);
router.get("/create", requireAdmin, categoryController.create);
router.post("/", requireAdmin, categoryController.store);
router.get("/:id", categoryController.show);
router.get("/edit/:id", requireAdmin, categoryController.edit);
router.patch("/:id", requireAdmin, categoryController.update);
router.delete("/:id", requireAdmin, categoryController.destroy);

module.exports = router;
