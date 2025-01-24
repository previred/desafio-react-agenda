import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { userApi } from '../api/users';
import { notification } from 'antd';

/**
 * Función helper para mostrar notificaciones.
 * 
 * @param {string} type - Tipo de notificación (success, error, etc.).
 * @param {string} message - Mensaje principal de la notificación.
 * @param {string} [description=''] - Descripción adicional de la notificación (opcional).
 */
const showNotification = (type, message, description = '') => {
  notification[type]({
    message,
    description,
    placement: 'topRight',
    duration: 4,  // Duración en segundos de la notificación
  });
};

/**
 * Acción asíncrona para obtener la lista de usuarios desde la API.
 * 
 * @param {Object} params - Parámetros para la solicitud de usuarios.
 * @param {number} params.page - Página de los usuarios a obtener.
 * @param {number} params.limit - Número máximo de usuarios por página.
 * @param {string} params.searchQuery - Término de búsqueda para filtrar usuarios (opcional).
 * 
 * @returns {Promise<Object[]>} - Lista de usuarios obtenidos.
 * 
 * @throws {string} - Mensaje de error si ocurre un fallo en la solicitud.
 */
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers', 
  async ({ page, limit, searchQuery }, { rejectWithValue }) => {
    try {
      return await userApi.getUsers(page, limit, searchQuery);
    } catch (error) {
      return rejectWithValue(error.message); // Devuelve el mensaje de error en caso de fallo
    }
  }
);

/**
 * Acción asíncrona para crear un nuevo usuario.
 * 
 * @param {Object} userData - Los datos del usuario a crear.
 * 
 * @returns {Promise<Object>} - Datos del usuario creado.
 * 
 * @throws {string} - Mensaje de error si ocurre un fallo en la solicitud.
 */
export const createUser = createAsyncThunk(
  'users/createUser',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await userApi.createUser(userData);
      showNotification('success', 'Usuario creado', 'El usuario ha sido creado exitosamente');
      return response;
    } catch (error) {
      showNotification('error', 'Error', error.message);
      return rejectWithValue(error.message); // Devuelve el mensaje de error en caso de fallo
    }
  }
);

/**
 * Acción asíncrona para eliminar un usuario.
 * 
 * @param {number} userId - ID del usuario a eliminar.
 * 
 * @returns {Promise<number>} - El ID del usuario eliminado.
 * 
 * @throws {string} - Mensaje de error si ocurre un fallo en la solicitud.
 */
export const deleteUser = createAsyncThunk(
  'users/deleteUser',
  async (userId, { rejectWithValue }) => {
    try {
      await userApi.deleteUser(userId);
      showNotification('success', 'Usuario eliminado', 'El usuario ha sido eliminado exitosamente');
      return userId; // Devuelve el ID del usuario eliminado
    } catch (error) {
      showNotification('error', 'Error', error.message);
      return rejectWithValue(error.message); // Devuelve el mensaje de error en caso de fallo
    }
  }
);

/**
 * Slice de Redux para manejar el estado de los usuarios.
 */
const usersSlice = createSlice({
  name: 'users',
  initialState: {
    users: [],            // Lista de usuarios
    status: 'idle',       // Estado de la solicitud ('idle', 'loading', 'succeeded', 'failed')
    error: null,          // Mensaje de error si ocurre algún problema
    currentPage: 1,       // Página actual de usuarios
    searchQuery: '',      // Término de búsqueda de usuarios
  },
  reducers: {
    /**
     * Establece la página actual para la paginación.
     * 
     * @param {Object} state - El estado actual.
     * @param {Object} action - El objeto de acción con la nueva página.
     */
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },

    /**
     * Establece el término de búsqueda para los usuarios.
     * 
     * @param {Object} state - El estado actual.
     * @param {Object} action - El objeto de acción con el nuevo término de búsqueda.
     */
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },

    /**
     * Limpia el mensaje de error del estado.
     * 
     * @param {Object} state - El estado actual.
     */
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Caso pendiente para la acción fetchUsers
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      // Caso exitoso para la acción fetchUsers
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.users = action.payload;
        state.error = null;
      })
      // Caso fallido para la acción fetchUsers
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
        showNotification('error', 'Error al cargar usuarios', action.payload);
      })
      
      // Caso pendiente para la acción createUser
      .addCase(createUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      // Caso exitoso para la acción createUser
      .addCase(createUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.users.push(action.payload); // Añade el nuevo usuario a la lista
        state.error = null;
      })
      // Caso fallido para la acción createUser
      .addCase(createUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      
      // Caso pendiente para la acción deleteUser
      .addCase(deleteUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      // Caso exitoso para la acción deleteUser
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.users = state.users.filter(user => user.id !== action.payload); // Filtra el usuario eliminado
        state.error = null;
      })
      // Caso fallido para la acción deleteUser
      .addCase(deleteUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

// Exportación de las acciones generadas por el slice
export const { setCurrentPage, setSearchQuery, clearError } = usersSlice.actions;

// Exportación del reducer para ser utilizado en el store
export default usersSlice.reducer;
