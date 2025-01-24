import React from "react";
import { Drawer, Form, Input, Button, message, Space } from "antd";
import { createUser } from "../api/users";

interface UserDrawerFormProps {
    open: boolean;
    onClose: () => void;
}

const UserDrawerForm: React.FC<UserDrawerFormProps> = ({ open, onClose }) => {
    const [form] = Form.useForm();

    const handleFinish = async (values: { photo: string; name: string; description: string }) => {
        try {
            await createUser(values);
            message.success("Usuario creado exitosamente");
            form.resetFields();
            onClose();
        } catch (error) {
            message.error("Error al crear usuario");
        }
    };

    return (
        <Drawer
            title="Agregar nuevo Contacto"
            open={open}
            onClose={onClose}
            extra={
                <Space>
                    <Button onClick={onClose}>Cancelar</Button>
                    <Button
                        type="primary"
                        onClick={() => form.submit()} // Ejecutar el submit del formulario
                    >
                        Guardar
                    </Button>
                </Space>
            }
        >
            <Form form={form} layout="vertical" onFinish={handleFinish}>
                <Form.Item
                    name="photo"
                    label="URL imagen de Perfil"
                    rules={[{ required: true, message: "Inserte la URL de la imagen de perfil" }]}
                >
                    <Input placeholder="Inserte la URL de la imagen de perfil" />
                </Form.Item>
                <Form.Item
                    name="name"
                    label="Nombre"
                    rules={[{ required: true, message: "Ingrese el nombre de contacto" }]}
                >
                    <Input placeholder="Ingrese el nombre de contacto" />
                </Form.Item>
                <Form.Item
                    name="description"
                    label="Descripción"
                    rules={[{ required: true, message: "Agregue la descripción del contacto" }]}
                >
                    <Input.TextArea rows={3} placeholder="Agregue la descripción del contacto" />
                </Form.Item>
            </Form>
        </Drawer>
    );
};

export default UserDrawerForm;
