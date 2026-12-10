const { Router } = require("express");
const healthRoutes = require("./health.routes");
const greetingRoutes = require("./greeting.routes");
const router = Router();

router.use("/health", healthRoutes);
router.use("/hello", greetingRoutes);
module.exports = router;
