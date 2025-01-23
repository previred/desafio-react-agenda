import React, { useState, useEffect } from 'react';
import { Drawer, Input, Button, Space } from 'antd';
import { createUserService } from '../../services';

interface AddUserFormProps {
  visible: boolean;
  onClose: () => void;
  onReload: () => void;
}

const AddUser: React.FC<AddUserFormProps> = ({
  visible,
  onClose,
  onReload,
}) => {

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    photo: '',
    name: '',
    description: '',
  });

  const [errors, setErrors] = useState({
    photo: false,
    name: false,
    description: false,
  });

  const handleSave = () => {
    const newErrors = {
      photo: formData.photo.trim() === "",
      name: formData.name.trim() === "",
      description: formData.description.trim() === "",
    };

    setErrors(newErrors);

    if (!Object.values(newErrors).includes(true)) {
      createUser();
      onReload();
    } else {
      console.error("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: false }); 
  };

  const clearInputs = () => {
    setFormData({
      photo: '',
      name: '',
      description: '',
    });
    setErrors({
      photo: false,
      name: false,
      description: false,
    });
  };

  const handleCancelar = () => {
    clearInputs();
    onClose();
  }

  const createUser = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await createUserService(formData);
      clearInputs();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
 
  return (
    <Drawer
      title={<span>Agregar Nuevo Contacto</span>}
      width={500}
      open={visible}
      onClose={handleCancelar}
      extra={
        <Space>
          <Button onClick={handleCancelar}>Cancelar</Button>
          <Button onClick={handleSave} type="primary">
            Guardar
          </Button>
        </Space>
      }
    >
      <p>URL de la imagen de perfil </p>
      <Input
        placeholder="Inserte la URL de la imagen de perfil"
        name="photo"
        value={formData.photo}
        onChange={handleChange}
      />
       {errors.photo && <p style={{ color: "red" }}>Este campo es obligatorio</p>}

      <p>Nombre </p>
      <Input
        placeholder="Escriba el nombre de contacto"
        name="name"
        value={formData.name}
        onChange={handleChange}
      />
      {errors.name && <p style={{ color: "red" }}>Este campo es obligatorio</p>}
      <p>Descripción </p>
      <Input
        placeholder="Agregue la descripción del contacto"
        name="description"
        value={formData.description}
        onChange={handleChange}
      />
      {errors.description && <p style={{ color: "red" }}>Este campo es obligatorio</p>}
    </Drawer>
  );
};

export default AddUser;
