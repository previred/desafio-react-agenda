import React, { useState } from 'react';
import { Button, Layout } from 'antd';
import UserList from './components/UserList';
import AddUserDrawer from './components/AddUserDrawer';
import { UserProvider } from './context/UserContext';
import { PlusOutlined } from '@ant-design/icons';
import '@ant-design/cssinjs';
import './App.css';

const { Header, Content } = Layout;

function App() {
  const [drawerVisible, setDrawerVisible] = useState(false);

  
  const openDrawer = () => {
    setDrawerVisible(true);
  };

 
  const closeDrawer = () => {
    setTimeout(() => {
      setDrawerVisible(false);
    }, 100); 
  };

  return (
    <UserProvider>
      <Layout>
        <Header className="header">
          <h1 className="title">Agenda Previred - Mi agenda de contactos laboral</h1>
        </Header>
        <Content className="content">
          <Button 
            type="primary" 
            onClick={openDrawer} 
            style={{ marginBottom: '20px' }}
          >
            <PlusOutlined style={{ fontSize: '20px' }} />
            Agregar Contacto
          </Button>
          <UserList />
          <AddUserDrawer 
            visible={drawerVisible} 
            onClose={closeDrawer}  
          />
        </Content>
      </Layout>
    </UserProvider>
  );
}

export default App;
