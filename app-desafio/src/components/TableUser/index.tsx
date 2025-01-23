import React from 'react';
import {
  Table,
  Input,
  TableColumnsType,
  Space,
  Avatar,
  Pagination,
} from 'antd';
import { DeleteOutlined, UserOutlined } from '@ant-design/icons';
import { TableContainer, PaginationContainer } from './style';
import { User } from '../../types';

const TableUser: React.FC = ({
  source,
  pageSize,
  totalUsers,
  currentPage,
  setCurrentPage,
  setPageSize,
  handleSearch
}) => {
  const columns: TableColumnsType<User> = [
    {
      title: 'Nombre',
      key: 'name',
      render: (_, record: User) => (
        <Space>
          <Avatar src={record?.photo} icon={<UserOutlined />} />
          <span>{record?.name}</span>
        </Space>
      ),
    },
    {
      title: 'Descripción',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Acciones',
      dataIndex: 'actions',
      key: 'actions',
      render: () => <DeleteOutlined />,
    },
  ];

  const handlePageChange = (page: number, pageSize: number) => {
    setCurrentPage(page);
    setPageSize(pageSize);
  };


  return (
    <>
      <Input.Search placeholder="Buscar contacto"  onSearch={handleSearch} />
      <TableContainer>
        <Table
          columns={columns}
          dataSource={source}
          rowKey="id"
          pagination={false}
        />
        <PaginationContainer>
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={totalUsers}
            onChange={handlePageChange}
            onShowSizeChange={handlePageChange}
          />
        </PaginationContainer>
      </TableContainer>
    </>
  );
};

export default TableUser;
