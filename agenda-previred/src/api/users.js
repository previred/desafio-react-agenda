import axios from 'axios';

// URL base para la API
const API_URL = 'http://localhost:9000';

// Creación de instancia de axios para configurar las opciones predeterminadas para todas las solicitudes
const api = axios.create({
  baseURL: API_URL, // URL base para las solicitudes
  timeout: 10000,   // Tiempo máximo de espera en milisegundos
  headers: {
    'Content-Type': 'application/json', // Tipo de contenido de las solicitudes
  },
});

/**
 * Objeto que agrupa las operaciones relacionadas con los usuarios.
 */
export const userApi = {
  /**
   * Obtiene una lista de usuarios desde la API.
   * 
   * @param {number} page - Página de la lista de usuarios a obtener (valor por defecto: 1).
   * @param {number} limit - Número máximo de usuarios a obtener por página (valor por defecto: 10).
   * @param {string} searchQuery - Término de búsqueda para filtrar los usuarios (opcional).
   * 
   * @returns {Promise<Object[]>} - Una promesa que resuelve con la lista de usuarios.
   * 
   * @throws {Error} - Si ocurre un error al realizar la solicitud.
   */
  getUsers: async (page = 1, limit = 10, searchQuery = '') => {
    try {
      // Se construyen los parámetros para la consulta
      const params = new URLSearchParams({
        _page: page,
        _limit: limit,
        ...(searchQuery && { q: searchQuery }), // Solo incluye el parámetro 'q' si searchQuery no está vacío
      });
      
      // Se realiza la solicitud GET para obtener los usuarios
      const response = await api.get(`/api/users?${params}`);
      return response.data;
    } catch (error) {
      // Manejo de errores según el tipo de error
      if (error.response) {
        throw new Error(`Error al obtener contactos: ${error.response.data.message || 'Error en el servidor'}`);
      } else if (error.request) {
        throw new Error('No se pudo conectar con el servidor');
      } else {
        throw new Error(`Error de conexión: ${error.message}`);
      }
    }
  },

  /**
   * Crea un nuevo usuario.
   * 
   * @param {Object} userData - Los datos del usuario a crear.
   * 
   * @returns {Promise<Object>} - Una promesa que resuelve con los datos del usuario creado.
   * 
   * @throws {Error} - Si ocurre un error al realizar la solicitud.
   */
  createUser: async (userData) => {
    try {
      // Se realiza la solicitud POST para crear un usuario
      const response = await api.post('/api/users', userData);
      return response.data;
    } catch (error) {
      // Manejo de errores según el tipo de error
      if (error.response) {
        throw new Error(`Error al crear contacto: ${error.response.data.message || 'Error en el servidor'}`);
      } else if (error.request) {
        throw new Error('No se pudo conectar con el servidor');
      } else {
        throw new Error(`Error de conexión: ${error.message}`);
      }
    }
  },

  /**
   * Elimina un usuario.
   * 
   * @param {number} userId - El ID del usuario a eliminar.
   * 
   * @returns {Promise<Object>} - Una promesa que resuelve con la confirmación de la eliminación.
   * 
   * @throws {Error} - Si ocurre un error al realizar la solicitud.
   */
  deleteUser: async (userId) => {
    try {
      // Se realiza la solicitud DELETE para eliminar un usuario
      const response = await api.delete(`/api/users/${userId}`);
      return response.data;
    } catch (error) {
      // Manejo de errores según el tipo de error
      if (error.response) {
        throw new Error(`Error al eliminar contatco: ${error.response.data.message || 'Error en el servidor'}`);
      } else if (error.request) {
        throw new Error('No se pudo conectar con el servidor');
      } else {
        throw new Error(`Error de conexión: ${error.message}`);
      }
    }
  },
};
