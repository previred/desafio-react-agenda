import axios from "axios";


const BASE_URL = "/api";

export const getUsers = async (queryParams = "") => {
  return axios.get(`${BASE_URL}/users${queryParams}`);
};

export const createUser = async (user: { name: string; description: string; photo: string }) => {
  return axios.post(`${BASE_URL}/users`, user);
};

// Eliminar un usuario
export const deleteUser = (id: number) => axios.delete(`${BASE_URL}/users/${id}`);
