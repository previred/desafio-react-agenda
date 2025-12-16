/**
 * Presentational form for creating and editing a contact
 * Validates presence of all fields before submit
 * @module components/ConnectedUserForm/UserForm
 */
import React, { useEffect } from 'react';
import { Form, Input, Button } from 'antd';
import { User } from '../../domain/models/User';

import { UserFormProps } from '../../application/types/UserFormTypes';

const UserForm: React.FC<UserFormProps> = ({ initialValues, onSubmit, onCancel, submitting }) => {
  const [form] = Form.useForm();

  // keep form values in sync when initialValues change (editing an existing user)
  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues as Partial<User>);
    } else {
      form.resetFields();
    }
  }, [initialValues, form]);

  return (
    <Form form={form} layout="vertical" initialValues={initialValues} onFinish={(vals) => onSubmit(vals as User)}>
      <Form.Item name="name" label="Nombre" rules={[{ required: true, message: 'Requerido' }]}>
        <Input placeholder="Nombre completo" />
      </Form.Item>

      <Form.Item name="description" label="Descripción" rules={[{ required: true, message: 'Requerido' }]}>
        <Input.TextArea rows={3} placeholder="Descripción breve" />
      </Form.Item>

      <Form.Item name="photo" label="Foto (URL)" rules={[{ required: true, message: 'Requerido' }]}>
        <Input placeholder="https://..." />
      </Form.Item>

      <Form.Item>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button onClick={onCancel} style={{ marginRight: 8 }}>
            Cancelar
          </Button>
          <Button type="primary" htmlType="submit" loading={submitting}>
            Guardar
          </Button>
        </div>
      </Form.Item>
    </Form>
  );
};

export default UserForm;
