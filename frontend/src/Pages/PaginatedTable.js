import React, { useState, useEffect } from 'react';
import { Table, Input, Button, Space, Drawer, Popconfirm, Form, Input as AntInput, message, Typography  } from 'antd';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';

import axios from 'axios';


const { Search } = Input;
const { Title, Text } = Typography;


const PaginatedTable = () => {
// Estado para manejar la visibilidad del Drawer y los detalles del usuario seleccionado
const [visible, setVisible] = useState(false);
const [selectedUser, setSelectedUser] = useState(null);

// Estado para manejar el Drawer de creación de nuevo usuario
const [visibleCreateDrawer, setVisibleCreateDrawer] = useState(false);
// Estado para el formulario de nuevo registro
const [form] = Form.useForm();

  // Estado para la tabla
  const [totalElements, setTotalElements] = useState(18);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [searchText, setSearchText] = useState('');

  // Función para cargar datos
  const fetchData = async (page, pageSize, search) => {
    setLoading(true);
    try {
      // funcion deberia retornar el total de registros para poder controlar la paginacion
      const response = await axios.get('http://localhost:9000/api/users?', {
        params: {
          _page: page, // Ajusta según el servicio (algunas APIs empiezan desde 0)
          _limit: pageSize,
          q: search || '',
        },
      });

      setData(response.data);
      setPagination((prev) => ({
        ...prev,
        total: totalElements,
      }));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Cargar datos cuando se actualiza paginación o búsqueda
  useEffect(() => {
    fetchData(pagination.current, pagination.pageSize, searchText);
  }, [pagination.current, pagination.pageSize, searchText]);

  // Manejar cambio de paginación
  const handleTableChange = (newPagination) => {
    setPagination((prev) => ({
      ...prev,
      current: newPagination.current,
      pageSize: newPagination.pageSize,
    }));
  };

  // Manejar búsqueda
  const handleSearch = (value) => {
    setSearchText(value);
    setPagination((prev) => ({
      ...prev,
      current: 1, // Reinicia a la primera página al buscar
    }));
  };


  // Eliminar un usuario por su ID
  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:9000/api/users/${id}`);
      fetchData(pagination.current, pagination.pageSize, searchText);
      setTotalElements(totalElements-1);
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };


  // Manejar la apertura del Drawer para agregar un nuevo usuario
  const showCreateDrawer = () => {
    setVisibleCreateDrawer(true);
  };

  // Manejar el cierre del Drawer de creación de usuario
  const closeCreateDrawer = () => {
    setVisibleCreateDrawer(false);
    form.resetFields(); // Limpiar los campos del formulario
  };

  // Enviar el formulario para crear un nuevo usuario
  const handleCreateUser = async (values) => {
    try {
      await axios.post('http://localhost:9000/api/users', values);
      message.success('Usuario creado exitosamente');
      setTotalElements(totalElements+1);
      closeCreateDrawer();
      fetchData(pagination.current, pagination.pageSize, searchText); // Recargar datos después de la creación
    } catch (error) {
      message.error('Error al crear usuario');
      console.error('Error creating user:', error);
    }
  };


  // Columnas de la tabla
  const columns = [
    {
        title: 'Nombre',
        dataIndex: 'photo',
        key: 'photo',
        render: (text, record) => (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={text} alt="Foto" style={{ width: '50px', height: '50px' }} />
            
            <a onClick={() => showDrawer(record)}>{record.name}</a> 

            </div>
          ),        
    },  
    {
      title: 'Descripción',
      dataIndex: 'description',
      key: 'description',
    },

    {
        title: 'Acciones',
        key: 'actions',
        render: (text, record) => (
          <Popconfirm
            title="¿Estás seguro de eliminar este usuario?"
            onConfirm={() => deleteUser(record.id)}
            okText="Sí"
            cancelText="No"
          >
            <Button type="link" icon={<DeleteOutlined />} />
          </Popconfirm>
        ),
      },    
  ];


// Manejar la apertura del Drawer con los detalles del usuario
const showDrawer = (user) => {
    setSelectedUser(user);
    setVisible(true);
  };

  // Manejar el cierre del Drawer
  const closeDrawer = () => {
    setVisible(false);
    setSelectedUser(null);
  };


  return (
    <div style={{ padding: '20px' }}>
    <Typography>
        <Title level={2}>Agenda Previred - Mi agenda de contactos laboral</Title> {/* Título */}
        <Text type="secondary">Aqui podra encontrar o buscar a todos sus contactos agregados, agregar nuevos contactos y eliminar contactos no deseados.</Text> {/* Subtítulo */}
      </Typography>

      <Space direction="vertical" style={{ marginBottom: 16, marginTop:16, width: '100%' }}>
        {/* Botón para abrir el Drawer de creación de nuevo usuario */}
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={showCreateDrawer}
          
        >
          Agregar Nuevo Usuario
        </Button>        
        
        <Search
          placeholder="Buscar por nombre"
          allowClear
          enterButton="Buscar"
          size="large"
          onSearch={handleSearch}
          style={{ width: '100%' }}  // Ajusta al 100% del ancho disponible

        />
      </Space>
      <Table
        columns={columns}
        dataSource={data}
        rowKey={(record) => record.id}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
        }}
        loading={loading}
        onChange={handleTableChange}
      />

    {/* Drawer para mostrar los detalles del usuario seleccionado */}
    <Drawer
        title="Detalles del Usuario"
        width={400}
        open={visible}
        onClose={closeDrawer}
        footer={null}
      >
        {selectedUser && (
          <div>
            <p><strong>ID:</strong> {selectedUser.id}</p>
            <img
              src={selectedUser.photo}
              alt="Foto"
              style={{ width: '100px', height: '100px', marginBottom: '20px' }}
            />
            <p><strong>Nombre:</strong> {selectedUser.name}</p>
            <p><strong>Descripción:</strong> {selectedUser.description}</p>
          </div>
        )}
      </Drawer>

{/* Drawer para agregar un nuevo usuario */}
<Drawer
        title="Crear Nuevo Usuario"
        width={400}
        open={visibleCreateDrawer}
        onClose={closeCreateDrawer}
        footer={null}
      >
        <Form
          form={form}
          onFinish={handleCreateUser}
          layout="vertical"
        >
          <Form.Item
            label="Nombre"
            name="name"
            rules={[{ required: true, message: 'Por favor ingresa el nombre' }]}
          >
            <AntInput />
          </Form.Item>
          <Form.Item
            label="Descripción"
            name="description"
            rules={[{ required: true, message: 'Por favor ingresa la descripción' }]}
          >
            <AntInput />
          </Form.Item>
          <Form.Item
            label="Foto URL"
            name="photo"
            rules={[{ required: true, message: 'Por favor ingresa la URL de la foto' }]}
          >
            <AntInput />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
              Crear Usuario
            </Button>
          </Form.Item>
        </Form>
      </Drawer>

    </div>
  );
};

export default PaginatedTable;
