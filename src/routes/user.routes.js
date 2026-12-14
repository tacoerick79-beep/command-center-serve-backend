import { Router } from "express";
import { userController } from "../controllers/user.controller.js";

const router = Router();

router.get("/", userController.getAllUsers);
router.post("/", userController.createUsers);
router.get("/:id", userController.getUsersId);
router.delete("/:id", userController.deleteUsers);
router.put("/:id", userController.updateUsers);
export default router;
