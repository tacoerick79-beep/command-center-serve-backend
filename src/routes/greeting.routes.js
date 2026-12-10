import { Router } from "express";

import { saludo } from "../controllers/greeting.controller.js";

const router = Router();

router.get("/:nombre", saludo);

export default router;
