import React, { useState } from "react";
import {  Button,  Drawer, Form ,Input as AntInput , Space, message  } from "antd";
import { PlusOutlined } from '@ant-design/icons';
import { createUser } from "../../../../services/agendaServices/usePostUser"; 


const DrawerAgenda: React.FC = () => {

    const [drawerVisible, setDrawerVisible] = useState<boolean>(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState<boolean>(false);
  
    const handleDrawerOpen = () => {
        setDrawerVisible(true);
      };
    
      const handleDrawerClose = () => {
        setDrawerVisible(false);
      };

      const handleSave = async () => {
        try {
          // Validar los campos
          const values = await form.validateFields();
          setLoading(true); // Activar el estado de carga
    
          const newUser = {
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
          //onClose();
    
          // Actualizar la lista de usuarios
          // onUserCreated();
        } catch (error) {
          message.error("Error al crear el usuario.");
        } finally {
          setLoading(false); // Desactivar el estado de carga
        }
      };

    return (
      <div>
       <Button
        type="primary"
        style={{ marginBottom: 16, marginLeft: 16 }}
        onClick={handleDrawerOpen}
        icon={<PlusOutlined/>}
      >
        Agregar Contacto
      </Button>

      <Drawer
        title="Agregar Nuevo Contacto"
        placement="right"
        onClose={handleDrawerClose}
        //visible={drawerVisible}
        open={drawerVisible}
        extra={
            <Space>
              <Button onClick={handleDrawerClose}>Cancel</Button>
              <Button type="primary" onClick={handleSave}>
                OK
              </Button>
            </Space>
          }
        >
            <Form 
            form={form} 
            layout="vertical"
            initialValues={{ campo1: "", campo2: "", campo3: "" }}>
            <Form.Item label="URL imagen de perfil" name="campo1"
            rules={
                [{ required: true, message: "Campo es obligatorio" }]
                }>
                <AntInput placeholder="URL imagen de perfil" />
            </Form.Item>
            <Form.Item label="Nombre" name="campo2"
            rules={
                [{ required: true, message: "Campo es obligatorio" }]
                }>
                <AntInput placeholder="Escriba el nombre de contacto" />
            </Form.Item>
            <Form.Item label="Descripción" name="campo3"
            rules={
                [{ required: true, message: "Campo es obligatorio" }]
                }>
                <AntInput placeholder="Agregue la descripción del contacto" />
            </Form.Item>
            </Form>
        </Drawer>
        </div>
    );
  };

  export default DrawerAgenda;