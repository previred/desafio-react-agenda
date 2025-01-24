import $ from "jquery";

export interface User {
  id: string;
  name: string;
  description: string;
  photo: string;
}

/**
 * Obtiene la lista de usuarios desde la API.
 * @returns Una promesa que resuelve con los datos de los usuarios.
 */
export const fetchUsers = async (): Promise<User[]> => {
  try {
    const response = await $.ajax({
      url: "http://localhost:3000/users",
      method: "GET",
      dataType: "json",
    });

    return response; // Devuelve los datos tal cual vienen de la API
  } catch (error) {
    console.error("Error al obtener los usuarios:", error);
    throw new Error("No se pudieron cargar los datos.");
  }
};