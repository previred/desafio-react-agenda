/**
 * Connected drawer + form for creating and editing contacts
 * Handles fetching a user when editing and dispatching create/update
 * @module components/ConnectedUserForm
 */
import React, { useEffect, useState } from 'react';
import { Drawer, Spin, notification } from 'antd';
import UserForm from './UserForm';
import { User } from '../../domain/models/User';
import { ConnectedUserFormProps } from '../../application/types/UserFormTypes';
import { useUsersContext } from '../../application/hooks/useUsersContext';

const ConnectedUserForm: React.FC<ConnectedUserFormProps> = ({ visible, onClose, userId, onSaved }) => {
  const { getById, createUser, updateUser } = useUsersContext();
  const [initialValues, setInitialValues] = useState<Partial<User> | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (!userId) {
        setInitialValues(undefined);
        return;
      }
      setLoading(true);
      try {
        const u = await getById(userId as number | string);
        if (mounted) setInitialValues(u);
      } catch (err) {
        notification.error({ message: 'Error cargando contacto' });
      } finally {
        setLoading(false);
      }
    };

    if (visible) load();

    return () => {
      mounted = false;
    };
  }, [userId, visible, getById]);

  /**
   * Handle form submission from the presentational UserForm
   * Performs create or update depending on presence of userId
   * @param {User} values
   */
  const handleSubmit = async (values: User) => {
    setSubmitting(true);
    try {
      if (userId) {
        await updateUser(userId as number | string, values);
        notification.success({ message: 'Contacto actualizado' });
      } else {
        await createUser(values);
        notification.success({ message: 'Contacto creado' });
      }
      onSaved && onSaved();
    } catch (err) {
      console.error(err);
      notification.error({ message: 'Error guardando contacto' });
    } finally {
      setSubmitting(false);
    }
  };

  const title = userId ? 'Editar Contacto' : 'Nuevo Contacto';

  return (
    <Drawer open={visible} onClose={onClose} title={title} width={420} destroyOnClose>
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <Spin />
        </div>
      ) : (
        <UserForm initialValues={initialValues} onCancel={onClose} onSubmit={handleSubmit} submitting={submitting} />
      )}
    </Drawer>
  );
};

export default ConnectedUserForm;

