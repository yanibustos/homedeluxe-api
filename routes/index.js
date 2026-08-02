const userRoutes = require("./userRoutes");
const productRoutes = require("./productRoutes");
const authRoutes = require("./authRoutes");
const orderRoutes = require("./orderRoutes");
const adminRoutes = require("./adminRoutes");
const categoryRoutes = require("./categoryRoutes");
const { expressjwt: checkJwt } = require("express-jwt");
const requireRole = require("../middleware/requireRole");

module.exports = (app) => {
  app.use("/", authRoutes);
  app.use("/products", productRoutes);
  app.use("/categories", categoryRoutes);

  app.use(checkJwt({ secret: process.env.JWT_SECRET, algorithms: ["HS256"] }));

  app.use("/users", requireRole("user", "admin"), userRoutes);
  app.use("/orders", requireRole("user", "admin"), orderRoutes);
  app.use("/admin", requireRole("admin"), adminRoutes);
};
