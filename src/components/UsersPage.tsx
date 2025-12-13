import { useState, useEffect } from 'react';
import { Row, Col, Button, Space, Spin, message, Card, Grid } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import UsersList from './UsersList';
import AddUserDrawer from './AddUserDrawer';
import SearchBar from './SearchBar';
import { useUsersContext } from '../context/UsersContext';

const UsersPage = () => {
  const { state, reload } = useUsersContext();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleOpen = () => setDrawerOpen(true);
  const handleClose = () => setDrawerOpen(false);

  useEffect(() => {
    if (state.error) {
      message.error(state.error);
    }
  }, [state.error]);

  const screens = Grid.useBreakpoint();
  const isMobile = !screens.md;

  return (
    <div className="app-shell">
      <Row justify="space-between" align="middle" style={{ marginBottom: 16 }} gutter={[16, 16]}>
        <Col xs={24} sm={18} md={14} lg={16}>
          <SearchBar />
        </Col>
        <Col xs={24} sm={6} md={10} lg={8} style={{ textAlign: isMobile ? 'left' : 'right' }}>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleOpen} block={isMobile}>
              Agregar contacto
            </Button>
          </Space>
        </Col>
      </Row>

      <Card className="users-card">
        <Spin spinning={state.loading}>
          <UsersList />
        </Spin>
      </Card>

      <AddUserDrawer visible={drawerOpen} onClose={handleClose} afterClose={reload} />
    </div>
  );
};

export default UsersPage;
