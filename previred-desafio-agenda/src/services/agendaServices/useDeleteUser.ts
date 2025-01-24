import $ from "jquery";

/**
 * Elimina un usuario por su ID desde la API.
 * @param id ID del usuario a eliminar.
 * @returns Una promesa que resuelve si la operación fue exitosa.
 */
export const deleteUser = async (id: string): Promise<void> => {
    try {
      await $.ajax({
        url: `http://localhost:3000/users/${id}`,
        method: "DELETE",
      });
    } catch (error) {
      console.error(`Error al eliminar el usuario con ID ${id}:`, error);
      throw new Error("No se pudo eliminar el usuario.");
    }
};