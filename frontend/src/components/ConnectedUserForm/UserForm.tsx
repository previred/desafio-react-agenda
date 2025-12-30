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
  const { useForm, Item } = Form;
  const [form] = useForm();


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
      <Item name="name" label="Nombre" rules={[{ required: true, message: 'Requerido' }]}>
        <Input placeholder="Nombre completo" />
      </Item>

      <Item name="description" label="Descripción" rules={[{ required: true, message: 'Requerido' }]}>
        <Input.TextArea rows={3} placeholder="Descripción breve" />
      </Item>

      <Item name="photo" label="Foto (URL)" rules={[{ required: true, message: 'Requerido' }]}>
        <Input placeholder="https://..." />
      </Item>

      <Item>
        <div className="form-actions">
          <Button onClick={onCancel} className="form-action-cancel">
            Cancelar
          </Button>
          <Button type="primary" htmlType="submit" loading={submitting} className="form-action-submit">
            Guardar
          </Button>
        </div>
      </Item> 
    </Form>
  );
};

export default UserForm;
