
import { Typography, Button, Row, Col, Input, Grid, Divider, Table, TableProps, Tooltip, TablePaginationConfig, message, Modal, Space, Avatar } from 'antd'
import { PlusOutlined, SearchOutlined, DeleteOutlined, UserOutlined } from '@ant-design/icons';
import { UserInterface } from '../../../interface/user';
import { useEffect, useState } from 'react';
import { useUserContext } from '../../../hooks/useUserContext';
import DrawerUsuario from '../drawer-usuario/drawer-usuario';
import { SorterResult } from 'antd/lib/table/interface';
import { ApiException } from '../../../adapters/api/errors/api_exception';
import './usuarios_component.scss'
const { Title, Paragraph, Text } = Typography
const { useBreakpoint } = Grid;

const UsuariosComponent = () => {
    const screens = useBreakpoint();
    const [messageApi, contextHolder] = message.useMessage();
    const { users, getUsersPaginated, pagination, totalUsers, setPagination, setAddUser, deleteUser } = useUserContext()
    const [modalEliminarUsuario, setModalEliminarUsuario] = useState<boolean>(false);
    const [usuarioEliminar, setUsuarioEliminar] = useState<UserInterface | undefined>(undefined);

    const agregarUsuario = () => {
        setAddUser(true)
    }

    const modalEliminar = (user: UserInterface) => {
        setUsuarioEliminar(user)
        setModalEliminarUsuario(true)
    }

    const eliminarUsuario = () => {
        if (usuarioEliminar) {
            setModalEliminarUsuario(false)
            const key = 'eliminarUser_' + usuarioEliminar.id
            messageApi.open({
                key,
                type: 'loading',
                content: 'Cargando...',
            });
            deleteUser(usuarioEliminar).then(() => {
                messageApi.open({
                    key,
                    type: 'success',
                    content: 'Contacto eliminado!',
                    duration: 2,
                });
            }).catch((error) => {
                if (error instanceof Error) messageApi.error(error.message)
            })
            setUsuarioEliminar(undefined)
        }
    }

    const columns: TableProps<UserInterface>['columns'] = [
        {
            title: 'Nombre',
            key: 'id',
            dataIndex: 'name',
            sorter: true,
            width: '250px',
            render: (text, record) => {
                return (
                    <Space>
                        <Avatar src={record.photo} icon={<UserOutlined />}></Avatar>
                        <Text className='name-contacto'>{text}</Text>
                    </Space>
                )
            }
        },
        {
            title: 'Descripción',
            key: 'id',
            dataIndex: 'description',
            sorter: true
        },
        {
            title: 'Acciones',
            align: 'center',
            render: (_text, record) => {
                return (
                    <Tooltip title="Eliminar contacto">
                        <DeleteOutlined onClick={() => modalEliminar(record)}></DeleteOutlined>
                    </Tooltip>
                )
            }
        }
    ]

    const onChangePagination = (newPagination: TablePaginationConfig, _: unknown, sorter: SorterResult<UserInterface> | SorterResult<UserInterface>[]) => {
        const sort = Array.isArray(sorter) 
            ? sorter[0]?.column?.dataIndex?.toString() ?? '' 
            : sorter?.column?.dataIndex?.toString() ?? '';
        const order = Array.isArray(sorter) 
            ? sorter[0]?.order ?? '' 
            : sorter?.order ?? '';
        setPagination({
            page: newPagination.current,
            limit: newPagination.pageSize,
            search: pagination.search,
            sort: sort || 'id',
            order: order === 'ascend' ? 'asc' : 'desc'
        })
    }

    const onChangeSearch = (value: string) => {
        setPagination({
            ...pagination,
            search: value
        })
    }

    useEffect(() => {
        getUsersPaginated(pagination).catch((error) => {
            if (error instanceof ApiException) {
                if (error.show_msg) messageApi.error(error.message)
            }
        })
    }, [getUsersPaginated, messageApi, pagination])

    return (
        <>
            {contextHolder}
            <Title>Agenda Previred - Mi agenda de contactos laboral</Title>
            <Paragraph className='sub-title'>Aquí podrá encontrar o buscar a todos sus contactos agregados, agregar nuevos contactos y eliminar contactos no deseados</Paragraph>
            <Row className='mt-3 mb-3'>
                <Col xs={24}>
                    <Button block={screens.xs} type='primary' icon={<PlusOutlined />} onClick={agregarUsuario}>Agregar Contacto</Button>
                </Col>
            </Row>
            <Input placeholder='Búsqueda...' suffix={<SearchOutlined />} onChange={(e) => onChangeSearch(e.target.value)}></Input>
            <Divider></Divider>
            <Table
                rowKey={'id'}
                columns={columns}
                dataSource={users}
                pagination={{
                    pageSize: pagination.limit,
                    total: totalUsers,
                    current: pagination.page
                }}
                onChange={onChangePagination}
                scroll={{
                    x: '600px'
                }}
            ></Table>

            <DrawerUsuario />
            <Modal
                title="Eliminar contacto"
                open={modalEliminarUsuario}
                cancelText={'Cancelar'}
                okText={'Si, eliminar'}
                onCancel={() => setModalEliminarUsuario(false)}
                onOk={eliminarUsuario}
            >
                <p>{`¿Está seguro que desea eliminar el contacto de nombre ${usuarioEliminar?.name}? Los cambios no son reversibles...`}</p>
            </Modal>
        </>
    )
}

export default UsuariosComponent