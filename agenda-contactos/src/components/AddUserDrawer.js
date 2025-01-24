import React, { useContext } from 'react';
import { Drawer, Form, Input, Button } from 'antd';
import { UserContext } from '../context/UserContext';
import { useForm } from 'antd/es/form/Form';
import useAddUserForm from '../hooks/useAddUserForm';

const AddUserDrawer = ({ visible, onClose }) => {
  const { refreshUsers } = useContext(UserContext);
  const [form] = useForm();
  const { loading, handleFinish } = useAddUserForm(onClose, refreshUsers);

  const handleCancel = () => {
    form.resetFields();  // Limpiar el formulario
    onClose();  // Cerrar el Drawer
  };

  const handleSave = () => {
    form.submit();  // Enviar el formulario
  };

  return (
    <Drawer
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Agregar nuevo Contacto</span>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <Button onClick={handleCancel} style={{ marginRight: 8 }}>
              Cancelar
            </Button>
            <Button onClick={handleSave} type="primary" loading={loading}>
              Guardar
            </Button>
          </div>
        </div>
      }
      width={600}
      onClose={handleCancel}  
      visible={visible} 
      footer={null}
      destroyOnClose  
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={(values) => handleFinish(values, form)}
      >
        <Form.Item
          label="URL Imagen de Perfil"
          name="photo"
          rules={[{ required: true, message: 'Por favor ingrese la URL de la imagen' }]}
        >
          <Input placeholder="Inserte la URL de la imagen de perfil" />
        </Form.Item>
        <Form.Item
          label="Nombre"
          name="name"
          rules={[{ required: true, message: 'Por favor ingrese el nombre' }]}
        >
          <Input placeholder="Escriba el nombre del contacto" />
        </Form.Item>
        <Form.Item
          label="Descripción"
          name="description"
          rules={[{ required: true, message: 'Por favor ingrese la descripción' }]}
        >
          <Input.TextArea placeholder="Agregue la descripción del contacto" />
        </Form.Item>
      </Form>
    </Drawer>
  );
};

export default AddUserDrawer;
