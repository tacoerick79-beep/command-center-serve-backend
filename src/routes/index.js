import { Router } from "express";
import healthRoutes from "./health.routes.js";
import greetingRoutes from "./greeting.routes.js";
import userRouter from "./user.routes.js";
const router = Router();

router.use("/health", healthRoutes);
router.use("/hello", greetingRoutes);
router.use("/users", userRouter);
export default router;
