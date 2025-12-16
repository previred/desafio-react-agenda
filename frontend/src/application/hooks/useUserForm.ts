import { notification } from 'antd';
import { useEffect, useState } from 'react';

import { User } from '../../domain/models/User';
import { useUsersContext } from './useUsersContext';

type UserFormProps = {
  userId?: number | string | null;
  visible: boolean;
  onSaved?: () => void;
};

export function useUserForm({ userId, visible, onSaved }: UserFormProps) {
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
        const user = await getById(userId as number | string);
        if (mounted) setInitialValues(user);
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
      notification.error({ message: 'Error guardando contacto' });
    } finally {
      setSubmitting(false);
    }
  };

  const title = userId ? 'Editar Contacto' : 'Nuevo Contacto';

  return { initialValues, loading, submitting, handleSubmit, title };
}
