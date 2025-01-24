import React, { useContext, useEffect, useState } from 'react';
import { Table, Input, Pagination, message, Button } from 'antd';
import api from '../apiConfig';
import { UserContext } from '../context/UserContext';
import { DeleteOutlined } from '@ant-design/icons';

const UserList = () => {
  const { users, setUsers, refresh } = useContext(UserContext);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);

  const fetchUsers = async (page = 1, query = '') => {
    setLoading(true);
    try {
      const { data, headers } = await api.get('/api/users', {
        params: { _page: page, _limit: 10, q: query },
      });
      setUsers(data);
      setTotalUsers(Number(headers['x-total-count']));
    } catch (error) {
      message.error('Error al cargar los usuarios.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(currentPage, search);
  }, [refresh, currentPage, search]);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/users/${id}`);
      message.success('Usuario eliminado correctamente');
      fetchUsers(currentPage, search);
    } catch (error) {
      message.error('Error al eliminar el usuario.');
    }
  };

  return (
    <div>
      <Input
        placeholder="Buscar usuario"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: '20px', width: '300px' }}
      />
      <Table
        dataSource={users}
        rowKey="id"
        columns={[
          {
            title: 'Nombre',
            dataIndex: 'name',
            render: (name, record) => (
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <img 
                  src={record.photo} 
                  alt="Usuario" 
                  style={{ width: 40, height: 40, borderRadius: '50%', marginRight: 10 }} 
                />
                <span style={{ color: 'blue' }}>{name}</span>
              </div>
            ),
          },
          {
            title: 'Descripción',
            dataIndex: 'description',
          },
          {
            title: 'Acciones',
            render: (text, record) => (
              <Button type="link" danger onClick={() => handleDelete(record.id)}>
                <DeleteOutlined />
              </Button>
            ),
          },
        ]}
        loading={loading}
        pagination={false}
      />
      <Pagination
        current={currentPage}
        total={totalUsers}
        pageSize={10}
        onChange={(page) => setCurrentPage(page)}
        style={{ marginTop: '20px', textAlign: 'center' }}
      />
    </div>
  );
};

export default UserList;
