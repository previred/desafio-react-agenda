import { Button, Drawer, Form, Input, Space, message } from "antd";
import { useUserContext } from "../../../hooks/useUserContext";
import { UserDtoInterface } from "../../../interface/user";
import { isValidUrl } from "../../../helpers/validation_helper";
import { ValidationError } from "../../../errors/validation_error";

const DrawerUsuario = () => {
    const [messageApi, contextHolder] = message.useMessage();
    const { addUser, setAddUser, createUser, isLoading } = useUserContext()

    const [form] = Form.useForm<UserDtoInterface>();

    const agregarUsuario = async () => {
        try {
            const data = await form.validateFields().catch(() => {
                throw new ValidationError('Debe ingresar los campos obligatorios')
            })
            await createUser(data)
            form.resetFields(['name', 'description', 'photo'])
            messageApi.success('Contacto registrado satisfactoriamente')
        } catch (error) {
            if (error instanceof ValidationError || error instanceof Error) messageApi.error(error.message)
        }
    }

    const onClose = () => {
        form.resetFields(['name', 'description', 'photo'])
        setAddUser(false)
    }

    return (
        <>
            {contextHolder}
            <Drawer
                title='Agregar nuevo contacto'
                open={addUser}
                size="large"
                extra={
                    <Space>
                        <Button onClick={onClose}>Cancelar</Button>
                        <Button type="primary" onClick={agregarUsuario} loading={isLoading}>
                            Guardar
                        </Button>
                    </Space>
                }
                onClose={onClose}
            >
                <Form
                    form={form}
                    name="usuario"
                    layout="vertical"
                    autoComplete="off"
                >
                    <Form.Item
                        label="URL imagen de Perfil"
                        name="photo"
                        rules={[
                            { required: true, message: 'Debe ingresar el URL de la imagen' },
                            { validator(_, value) { 
                                if (!isValidUrl(value)) {
                                    return Promise.reject(new Error('Debe ingresar un URL válido'))
                                }
                                return Promise.resolve()
                            }, message: 'Debe ingresar un URL válido' }
                        ]}
                        hasFeedback
                    >
                        <Input
                            placeholder="Inserte la URL de la imagen de perfil"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Nombre"
                        name="name"
                        rules={[
                            { required: true, message: 'Debe ingresar el nombre de contacto' },
                            { max: 100, message: 'No debe sobrepasar los 100 caracteres'}
                        ]}
                        hasFeedback
                    >
                        <Input
                            placeholder="Escriba el nombre de contacto"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Descripción"
                        name="description"
                        rules={[{ required: true, message: 'Debe ingresar la descripción del contacto' }]}
                        hasFeedback
                    >
                        <Input
                            placeholder="Agregue la descripción del contacto"
                        />
                    </Form.Item>
                </Form>
            </Drawer>
        </>
    )
}

export default DrawerUsuario