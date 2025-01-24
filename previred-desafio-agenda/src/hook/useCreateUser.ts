import { useState } from 'react';
import { message } from 'antd';
import { createUser } from '../services/agendaServices/usePostUser'; 

interface User {
  id: string;
  name: string;
  description: string;
  photo: string;
}

const useCreateUser = (onUserCreated: () => void) => {
  const [loading, setLoading] = useState(false);

  const handleCreateUser = async (values: any, form: any, setDrawerVisible: (visible: boolean) => void) => {
    try {
      // Validar los campos
      await form.validateFields();
      setLoading(true); // Activar el estado de carga

      const newUser: User = {
        id: String(Date.now()), // Generar un id único (en un entorno real esto lo maneja el backend)
        name: values.campo2,
        description: values.campo3,
        photo: values.campo1 || "https://via.placeholder.com/40", // Imagen por defecto si no se proporciona
      };

      // Llamar al servicio para crear el usuario
      await createUser(newUser);
      message.success(`Usuario ${newUser.name} creado con éxito`);

      // Limpiar el formulario y cerrar el Drawer
      form.resetFields();
      setDrawerVisible(false);

      // Actualizar la lista de usuarios
      onUserCreated();
    } catch (error) {
      message.error("Error al crear el usuario.");
    } finally {
      setLoading(false); // Desactivar el estado de carga
    }
  };

  return { handleCreateUser, loading };
};


export default useCreateUser;