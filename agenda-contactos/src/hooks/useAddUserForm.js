import { useState } from 'react';
import { message } from 'antd';
import api from '../apiConfig';

const useAddUserForm = (onClose, refreshUsers) => {
  const [loading, setLoading] = useState(false);

  const handleFinish = async (values, form) => {
    setLoading(true);
    try {
      await api.post('/api/users', values, {
        headers: { 'Content-Type': 'application/json' },
      });
      message.success('Usuario agregado exitosamente');
      refreshUsers();
    } catch (error) {
      message.error('Error al agregar usuario');
    } finally {
      setLoading(false);
      onClose(); 
      form.resetFields(); 
    }
  };

  return {
    loading,
    handleFinish,
  };
};

export default useAddUserForm;
