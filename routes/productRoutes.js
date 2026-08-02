const express = require("express");
const productController = require("../controllers/productController");
const router = express.Router();
const { expressjwt: checkJwt } = require("express-jwt");
const requireRole = require("../middleware/requireRole");
const requireAuth = checkJwt({ secret: process.env.JWT_SECRET, algorithms: ["HS256"] });
const requireAdmin = [requireAuth, requireRole("admin")];

router.get("/", productController.index);
router.get("/featured", productController.showByFeatured);
router.get("/create", requireAdmin, productController.create);
router.get("/edit/:id", requireAdmin, productController.edit);
router.get("/:id", productController.show);

router.post("/", requireAdmin, productController.store);
router.patch("/:id", requireAdmin, productController.update);
router.delete("/:id", requireAdmin, productController.destroy);

module.exports = router;
