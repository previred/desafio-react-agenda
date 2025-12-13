import { Drawer, Form, Input, Button, Grid } from 'antd';
import { useUsersContext } from '../context/UsersContext';

interface Props {
  visible: boolean;
  onClose: () => void;
  afterClose?: () => void;
}

/**
 * AddUserDrawer
 * - Controlled Drawer with a Form that validates required fields
 * - Uses `addUser` from UsersContext and resets form on success
 */
const AddUserDrawer = ({ visible, onClose, afterClose }: Props) => {
  const { addUser } = useUsersContext();
  const [form] = Form.useForm();
  const screens = Grid.useBreakpoint();
  const isMobile = !screens.md;

  const handleFinish = async (values: any) => {
    try {
      await addUser(values);
      form.resetFields();
      onClose();
      afterClose && afterClose();
    } catch (err: any) {
      // present user friendly error; the context createUser will propagate the message
      // but UI-level friendly message can be shown here if needed
      // Instead we rely on global error handler (UsersContext) that sets `state.error`
    }
  };

  return (
    <Drawer
      title="Agregar contacto"
      placement={isMobile ? 'bottom' : 'right'}
      open={visible}
      onClose={onClose}
      destroyOnClose
      footer={null}
      width={isMobile ? '100%' : 480}
      height={isMobile ? '60%' : undefined}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item
          name="name"
          label="Nombre"
          rules={[{ required: true, message: 'Nombre es requerido' }]}
        >
          <Input placeholder="Nombre completo" />
        </Form.Item>
        <Form.Item
          name="description"
          label="Descripción"
          rules={[{ required: true, message: 'Descripción es requerida' }]}
        >
          <Input placeholder="Descripción" />
        </Form.Item>
        <Form.Item
          name="photo"
          label="URL Foto"
          rules={[{ required: true, message: 'URL foto es requerida' }]}
        >
          <Input placeholder="https://..." />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Guardar
          </Button>
        </Form.Item>
      </Form>
    </Drawer>
  );
};

export default AddUserDrawer;
