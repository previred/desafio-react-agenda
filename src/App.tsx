import React from 'react';
import { Layout, Typography } from 'antd';
import { UsersProvider } from './context/UsersContext';
import UsersPage from './components/UsersPage';

const { Header, Content } = Layout;

function App() {
  return (
    <Layout className="app-shell">
      <Header style={{ background: 'transparent', padding: 0 }}>
        <Typography.Title level={3} style={{ margin: 0 }}>
          Agenda de contactos
        </Typography.Title>
      </Header>
      <Content style={{ marginTop: 16 }}>
        <UsersProvider>
          <UsersPage />
        </UsersProvider>
      </Content>
    </Layout>
  );
}

export default App;
