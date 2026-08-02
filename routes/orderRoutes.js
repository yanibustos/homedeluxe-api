const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const requireRole = require("../middleware/requireRole");
const requireSelfOrRole = require("../middleware/requireSelfOrRole");

router.get("/", requireRole("admin"), orderController.index);
router.get("/create", orderController.create);
router.post("/", orderController.store);
router.get(
  "/getOrdersByUser/:userId",
  requireSelfOrRole("userId", "admin"),
  orderController.getOrdersbyUser,
);
router.get("/:id", orderController.show);

router.get("/:id/edit", requireRole("admin"), orderController.edit);
router.patch("/:id", requireRole("admin"), orderController.update);
router.delete("/:id", requireRole("admin"), orderController.destroy);

router.patch("/:id/status", requireRole("admin"), orderController.updateStatus);

module.exports = router;
