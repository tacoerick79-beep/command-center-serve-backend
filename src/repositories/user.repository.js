import User from "../models/user.model.js";

export const userRepository = {
  async findAll() {
    return await User.findAll({
      order: [["id", "ASC"]],
    });
  },

  async create(data) {
    await User.create(data);
  },
};
