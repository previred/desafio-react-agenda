import $ from "jquery";

export interface User {
    id: string;
    name: string;
    description: string;
    photo: string;
  }
  /**
 * Crea un nuevo usuario en la API.
 * @param user Datos del usuario a crear.
 * @returns Una promesa que resuelve con el usuario creado.
 */
export const createUser = async (user: User): Promise<User> => {
    try {
      const response = await $.ajax({
        url: "http://localhost:3000/users",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(user),
        dataType: "json",
      });
      return response;
    } catch (error) {
      console.error("Error al crear el usuario:", error);
      throw new Error("No se pudo crear el usuario.");
    }
  };