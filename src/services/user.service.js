import { userRepository } from "../repositories/user.repository.js";

export const userService = {
  async getAllUsers() {
    return await userRepository.findAll();
  },

  async createUser(data) {
    const { name, email } = data;

    const nuevoDatos = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
    };

    return await userRepository.create(nuevoDatos);
  },
};
