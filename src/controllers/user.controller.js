import { userService } from "../services/user.service.js";

export const userController = {
  async getAllUsers(req, res) {
    const user = await userService.getAllUsers();

    res.status(200).json({
      status: "ok",
      message: "Usuarios listado correctamente.",
      data: user,
      timestamp: new Date().toISOString(),
    });
  },

  async createUsers(req, res) {
    const resul = await userService.createUser(req.body);
    res.status(201).json({
      status: "ok",
      message: "Usuarios creados correctamente.",
      data: resul,
      timestamp: new Date().toISOString(),
    });
  },
};
