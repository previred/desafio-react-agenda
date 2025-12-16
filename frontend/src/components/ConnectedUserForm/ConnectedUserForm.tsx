/**
 * Connected drawer + form for creating and editing contacts
 * Handles fetching a user when editing and dispatching create/update
 * @module components/ConnectedUserForm
 */
import { Drawer, Spin } from 'antd';
import React from 'react';

import UserForm from './UserForm';
import { useUserForm } from '../../application/hooks';

import { ConnectedUserFormProps } from '../../application/types/UserFormTypes';

const ConnectedUserForm: React.FC<ConnectedUserFormProps> = ({ visible, onClose, userId, onSaved }) => {
  const { initialValues, loading, submitting, handleSubmit, title } = useUserForm({ userId, visible, onSaved });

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

