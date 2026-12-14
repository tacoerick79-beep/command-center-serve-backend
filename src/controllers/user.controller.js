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

  async getUsersId(req, res) {
    const id = req.params.id;
    const user = await userService.getUsersId(id);

    const message =
      user === null
        ? "Usuario no encontrado"
        : "Usuario listado correctamente.";

    res.status(200).json({
      status: "ok",
      message: message,
      data: user,
      timestamp: new Date().toISOString(),
    });
  },

  async deleteUsers(req, res) {
    const parametro = req.params.id;
    const id = Number(parametro);
    const user = await userService.deleteUser(id);
    res.status(200).json({
      status: "ok",
      message: "Usuario eliminado correctamente.",
      data: user,
      timestamp: new Date().toISOString(),
    });
  },

  async updateUsers(req, res) {
    let respuesta = {
      status: 200,
      message: "",
    };
    const parametro = req.params.id;
    const id = Number(parametro);
    if (Number.isInteger(id) === false) {
      respuesta.status = 500;
      respuesta.message = "Que envias pues no es un numero bobo";
      res.status(respuesta.status).json({
        status: "Error",
        message: respuesta.message,
        data: null,
        timestamp: new Date().toISOString(),
      });
    } else {
 

      const data = req.body;
      const update = await userService.updateUser(data, id);
      res.status(respuesta.status).json({
        status: "ok",
        message: respuesta.message,
        data: update,
        timestamp: new Date().toISOString(),
      });
    }
  },
};
