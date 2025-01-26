import { Drawer, Avatar, Button, Form, Input, Space, Table, Row, Col } from 'antd';
import Icon, { DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { useUser } from "./user"  
import { ChangeEvent, useEffect, useState } from 'react';

interface User {
  id: number;
  name: string;
  description: string;
  photo: string;
}

const ComponentUser = () => {
  const { users, loading, fetchUsers, fetchUserByName, deleteUser, addUser } = useUser();
  const [findUser, setFindUser] = useState<string>('');  
  const [state, setState] = useState(false); 
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    photo: '',
  });

  const handleChange = async (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.preventDefault();
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleFindUser = async () => {
    try {
      if(findUser===''){
        await fetchUsers();
      }else{
        fetchUserByName(findUser)
      }      
    } catch (error: any) {
      console.error('Error finding user:', error);
    }
  };  

  const deleteUserById = async (idUser: string) => {    
    try {
        await deleteUser(idUser);
        await fetchUsers();
    } catch (error: any) {
      console.error('Error Delet user:', error);
    }
  }; 
  
  const handleSaveUser = async () => {
    try {
      const newUser:User ={id:0, name:formData.name, description:formData.description, photo:formData.photo}
      await addUser(newUser)  
      setFormData({name: '', description: '',photo: '',
      })
      onClose();
    } catch (error: any) {
      console.error('Error finding user:', error);
    }
  }; 
  

  useEffect (() => {
    fetchUsers();
  }, []);

  const columns = [  
    {
      title: '',     
      key: 'photo',
      render: (_: any, record: User) => (
        <Space>
          <Avatar src={record.photo} />
        </Space>
      ),
    },  
    {
      title: 'Nombre',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Descripción',
      dataIndex: 'description',
      key: 'description',
    },    
    {
      title: 'Acciones',
      key: 'actions',      
      render: (_: any, record: User) => (
        <Space>
          <Button type="link" onClick={()=>deleteUserById(record.id.toString())} value={record.id} danger icon={<DeleteOutlined />} >            
          </Button>
        </Space>
      ),
    },
  ];

  const showDrawer = () => {
    setState(true);
  };

  const onClose = () => {
    setState(false);
  };

  return (
    <div style={{width: '100%',  padding: '10px'}}>        
          <div  style={{width: '100%', borderTop: '1px', padding: '10px', textAlign: 'left'}}>
              <Button type="primary" onClick={showDrawer}>
                <Icon type="plus" /> Agregar Contacto
              </Button>
          </div>

          
          <Drawer title="Agregue Nuevo Contacto" width={420} onClose={onClose} open={state} bodyStyle={{ paddingBottom: 80 }}>
              <Form layout="vertical" requiredMark >
                  <Row gutter={16}>                            
                    <Col span={24}>
                      <Form.Item label="URL imagen de Perfil">
                          <Input name='photo' id='photo' onChange={handleChange} placeholder="Inserte la url de la imagen del perfil" />
                      </Form.Item>                          
                    </Col>
                  </Row>
                  <Row gutter={16}>                                    
                    <Col span={24}>
                      <Form.Item label="Nombre">
                        <Input name='name' id='name' onChange={handleChange} placeholder="Escriba el nombre del contacto" />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row gutter={16}>
                    <Col span={24}>
                      <Form.Item label="Description">
                        <Input name='description' id='description' onChange={handleChange} placeholder="Agregue la descripcion del contacto" />                                          
                      </Form.Item>
                    </Col>                                    
                  </Row>                                  
              </Form>
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  bottom: 0,
                  width: '50%',
                  borderTop: '1px solid #e9e9e9',
                  padding: '10px 16px',
                  background: '#fff',
                  textAlign: 'right',
                }}
              >
                <Button onClick={onClose} style={{ marginRight: 8 }}> Cancelar </Button>
                <Button onClick={handleSaveUser} type="primary"> Guardar</Button>
              </div>
          </Drawer>
          <div  style={{width: '100%', borderTop: '1px ', padding: '10px', textAlign: 'left'}}>
            <Form layout="horizontal" labelCol={{ span: 4 }} wrapperCol={{ span: 20 }}>
              <Space.Compact style={{ width: '100%' }}>
                <Input placeholder="Ingrese nombre de usuario" type='number' id="findUser" name="findUser" value={findUser} onChange={(e) => setFindUser(e.target.value)}/>
                <Button type="primary" onClick={handleFindUser} icon={<SearchOutlined />}></Button>
              </Space.Compact>
            </Form>

            <Table<User> columns={columns} dataSource={users} loading={loading} rowKey="id"/>
          </div>
          
      
          
    </div>
  )
}

export default ComponentUser