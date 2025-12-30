/**
 * Users list component
 * Matches the design in README (avatar, bold name, description to the right)
 * @module components/UsersList
 */
import React, { useState } from 'react';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { List, Avatar, Input, Button, Pagination, Popconfirm, message, Row, Col, Grid } from 'antd';

import ConnectedUserForm from '../ConnectedUserForm';
import { useUsersContext } from '../../application/hooks';

const UsersList: React.FC = () => {
  const { users, loading, page, limit, total, setPage, setQuery, reload, deleteUser } = useUsersContext();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | string | null>(null);
  const screens = Grid.useBreakpoint();

  /**
   * Handle search input submission
   * @param {string} val
   */
  const onSearch = (val: string) => {
    setQuery(val || undefined);
    // reset to first page when searching
    setPage(1);
  };

  /**
   * Open the drawer to create a new contact
   */
  const openCreate = () => {
    setEditingId(null);
    setDrawerOpen(true);
  };

  /**
   * Open the drawer to edit an existing contact
   * @param {number|string} id
   */
  const openEdit = (id: number | string) => {
    setEditingId(id);
    setDrawerOpen(true);
  };

  /**
   * Delete a user by id and show notifications
   * @param {number|string} id
   */
  const onDelete = async (id: number | string) => {
    try {
      await deleteUser(id);
      message.success('Contacto eliminado');
    } catch (error) {
      console.error(error);
      message.error('Error eliminando contacto');
    }
  };

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 16 }} wrap>
        <Col xs={24} sm={16} md={12} lg={10} style={{ marginBottom: 8 }}>
          <Input.Search placeholder="Buscar" onSearch={onSearch} allowClear style={{ width: '100%', maxWidth: 360 }} />
        </Col>
        <Col xs={24} sm={8} style={{ textAlign: screens.md ? 'right' : 'left' }}>
          <Button type="primary" onClick={openCreate} icon={<PlusOutlined />} style={{ width: screens.md ? 'auto' : '100%' }}>
            Agregar Contacto
          </Button>
        </Col>
      </Row>

      <List
        loading={loading}
        itemLayout="horizontal"
        dataSource={users}
        renderItem={(item) => (
          <List.Item
            actions={[
              <Button key="edit" type="link" icon={<EditOutlined />} onClick={() => item.id != null && openEdit(item.id)}>
                Editar
              </Button>,
              <Popconfirm key="del" title="Eliminar?" onConfirm={() => item.id != null && onDelete(item.id)}>
                <Button danger icon={<DeleteOutlined />}>Eliminar</Button>
              </Popconfirm>
            ]}
            style={{ padding: 16, borderRadius: 6, marginBottom: 8 }}
          >
            <List.Item.Meta
              avatar={<Avatar src={item.photo} size={screens.md ? 64 : 48} />}
              title={<div style={{ fontWeight: 700 }}>{item.name}</div>}
              description={<div className="user-desc" style={{ marginTop: 8, color: '#666' }}>{item.description}</div>}
            />
          </List.Item>
        )}
      />

      <div style={{ textAlign: 'right', marginTop: 12 }}>
        <Pagination current={page} pageSize={limit} total={total} onChange={(p) => setPage(p)} showSizeChanger={false} />
      </div>

      <ConnectedUserForm
        visible={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setEditingId(null);
        }}
        userId={editingId}
        onSaved={() => {
          setDrawerOpen(false);
          setEditingId(null);
          reload();
        }}
      />
    </div>
  );
};

export default UsersList;
