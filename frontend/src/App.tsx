import React from 'react';
import { Layout, PageHeader } from 'antd';

import UsersPage from './pages/UsersPage/UsersPage';
import { UsersProvider } from './application/context/UsersContext';

const { Content } = Layout;

const App: React.FC = () => {
  return (
    <Layout>
      <PageHeader title="Agenda de Contactos" />
      <Content style={{ padding: '24px' }}>
        <UsersProvider>
          <UsersPage />
        </UsersProvider>
      </Content>
    </Layout>
  );
};

export default App;
