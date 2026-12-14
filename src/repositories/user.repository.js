import User from "../models/user.model.js";

export const userRepository = {
  async findAll() {
    return await User.findAll({
      order: [["id", "ASC"]],
    });
  },

  async create(data) {
    return await User.create(data);
  },

  async update(data, id) {
    const datos = await User.findByPk(id);

    return await datos.update(data);
  },

  async findId(id) {
    const resultado = await User.findByPk(id, {
      order: [["id", "ASC"]],
    });

    if (!resultado) {
      return null;
    } else {
      return resultado;
    }
  },

  async delete(id) {
    const dato = await User.findByPk(id);
    return await dato.destroy();
  },
};
