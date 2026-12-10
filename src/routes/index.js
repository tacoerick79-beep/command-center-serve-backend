import { Router } from "express";
import healthRoutes from "./health.routes.js";
import greetingRoutes from "./greeting.routes.js";
const router = Router();

router.use("/health", healthRoutes);
router.use("/hello", greetingRoutes);

export default router;
