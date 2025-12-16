import React from 'react';
import { Card } from 'antd';

import UsersList from '../../components/UsersList/UsersList';

const UsersPage: React.FC = () => {
  return (
    <Card>
      <UsersList />
    </Card>
  );
};

export default UsersPage;
