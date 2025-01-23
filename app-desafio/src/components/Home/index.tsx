import React, { useState, useEffect } from 'react';

import {
  Button,
  Typography,
} from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { Container } from "./style";
import TableUser from "../TableUser"
import AddUser from "../AddUser"
import { getUsersService } from '../../services';
import {User} from '../../types'

const Home = () => {
 
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [totalUsers, setTotalUsers] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(6);
  const [searchText, setSearchText] = useState<string>('');
  const [allUsers, setAllUsers] = useState<[]>([]);

  const showDrawer = () => {
    setIsDrawerVisible(true);
  };

  const closeDrawer = () => {
    setIsDrawerVisible(false);
  };

  const reload = () => {
    closeDrawer()
    getUsers();
  }

  const getUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getUsersService(currentPage, pageSize);
      setUsers(response?.data || []); 
      setAllUsers(response?.data)
      setTotalUsers(response?.total);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value: string) => {
    setSearchText(value.toLowerCase());
    setLoading(true);
    getUsersService(1, pageSize, value) 
      .then((response) => {
        setUsers(response.data); 
        setTotalUsers(response.total); 
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
        getUsers();
  }, [currentPage]);

  return (
    <Container>
      <Typography.Title level={1}>
        Agenda Previred - Mi agenda de contactos laboral
      </Typography.Title>

      <Typography.Paragraph>
        Aquí podrá encontrar o buscar a todos sus contactos agregados, agregar
        nuevos contactos y eliminar contactos no deseados.
      </Typography.Paragraph>

      <Button
        type="primary"
        icon={<PlusOutlined />}
        style={{ marginBottom: 14 }}
        onClick={showDrawer}
      >
        Agregar Contacto
      </Button>
      
      <TableUser 
          source={users}
          pageSize={pageSize}
          totalUsers={totalUsers} 
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          setPageSize={setPageSize}
          handleSearch={handleSearch}
      />

      <AddUser
        visible={isDrawerVisible}
        onClose={closeDrawer}
        onReload={reload}
      /> 
       {loading && <p>Cargando...</p>}
       {error && <p>Error: {error}</p>}

    </Container>
  );
};

export default Home;
