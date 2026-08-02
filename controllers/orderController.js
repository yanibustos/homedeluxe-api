const { Order, User, Product } = require("../models");

const orderController = {
  index: async (req, res) => {
    try {
      const orders = await Order.findAll({
        include: [
          {
            model: User,
            attributes: { exclude: ["password", "createdAt", "updatedAt"] },
            paranoid: false,
          },
        ],
      });

      return res.status(200).json(orders);
    } catch (error) {
      return res.status(500).json({ msg: error.message });
    }
  },

  show: async (req, res) => {
    try {
      const order = await Order.findByPk(req.params.id, {
        include: [
          {
            model: User,
            attributes: { exclude: ["password"] },
            paranoid: false,
          },
        ],
      });

      if (!order) {
        return res.status(404).json({ msg: "Order not found" });
      }

      if (req.auth.role === "user" && String(order.userId) !== String(req.auth.sub)) {
        return res.status(403).json({ msg: "Forbidden" });
      }

      return res.status(200).json({ order });
    } catch (error) {
      return res.status(500).json({ msg: error.message });
    }
  },

  create: async (req, res) => {},

  store: async (req, res) => {
    try {
      const { items, shippingAddress, paymentMethod } = req.body;
      const userId = req.auth.role === "user" ? req.auth.sub : req.body.userId;

      if (!userId || !items || items.length === 0) {
        return res.status(400).json({ msg: "Invalid data" });
      }

      const order = await Order.create({
        userId,
        items,
        shippingAddress,
        paymentMethod,
      });

      return res.status(201).json({ order });
    } catch (error) {
      return res.status(500).json({ msg: error.message });
    }
  },

  updateStatus: async (req, res) => {
    try {
      const { status } = req.body;
      const { id } = req.params;

      const order = await Order.findByPk(id);
      if (!order) {
        return res.status(404).json({ msg: "Order not found" });
      }

      order.status = status;
      await order.save();

      return res.status(200).json({ msg: "Order status updated", order });
    } catch (error) {
      return res.status(500).json({ msg: error.message });
    }
  },

  getOrdersbyUser: async (req, res) => {
    try {
      const { userId } = req.params;

      const orders = await Order.findAll({ where: { userId } });

      if (!orders) {
        return res.status(404).json({ msg: "There is no orders yet" });
      }

      return res.status(200).json({ msg: "Orders retrieved successfully", orders });
    } catch (error) {
      return res.status(500).json({ msg: error.message });
    }
  },

  edit: async (req, res) => orderController.show(req, res),

  update: async (req, res) => {
    try {
      const order = await Order.findByPk(req.params.id);
      if (!order) {
        return res.status(404).json({ msg: "Order not found" });
      }

      const allowedFields = ["userId", "items", "shippingAddress", "paymentMethod", "status"];
      const changes = Object.fromEntries(
        allowedFields
          .filter((field) => Object.prototype.hasOwnProperty.call(req.body, field))
          .map((field) => [field, req.body[field]]),
      );

      if (Object.keys(changes).length === 0) {
        return res.status(400).json({ msg: "No valid order fields provided" });
      }

      await order.update(changes);
      return res.status(200).json({ msg: "Order updated successfully", order });
    } catch (error) {
      return res.status(500).json({ msg: error.message });
    }
  },

  destroy: async (req, res) => {
    try {
      const order = await Order.findByPk(req.params.id);
      if (!order) {
        return res.status(404).json({ msg: "Order not found" });
      }

      await order.destroy();
      return res.status(200).json({ msg: "Order deleted successfully" });
    } catch (error) {
      return res.status(500).json({ msg: error.message });
    }
  },
};

module.exports = orderController;
