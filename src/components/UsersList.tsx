import { DeleteOutlined } from '@ant-design/icons';
import { Avatar, Button, Grid, List, Modal, Pagination, Space, Tooltip, Typography } from 'antd';
import { useUsersContext } from '../context/UsersContext';
import type { User } from '../types';

/**
 * UsersList component
 * Renders a paginated, searchable list of users using Ant Design components.
 */
const UsersList = () => {
  const screens = Grid.useBreakpoint();
  const isMobile = !screens.md;
  const { state, setPage, setLimit, deleteUser } = useUsersContext();
  const { users, total, page, limit } = state;

  const onPageChange = (p: number) => setPage(p);
  const onLimitChange = (_page: number, newLimit: number) => setLimit(newLimit);

  const showDeleteConfirm = (id: number, name: string) => {
    Modal.confirm({
      title: `¿Eliminar ${name}?`,
      content: 'Esta acción no se puede deshacer.',
      okText: 'Eliminar',
      okType: 'danger',
      onOk() {
        return deleteUser(id);
      },
    });
  };

  return (
    <div>
      <List
        dataSource={users}
        rowKey={(item: User) => item.id}
        locale={{ emptyText: 'No hay usuarios' }}
        renderItem={(item: User) => (
          <List.Item
            className="users-list-item"
            key={item.id}
            actions={
              !isMobile
                ? [
                    <Button
                      key={`del-${item.id}`}
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => showDeleteConfirm(item.id, item.name)}
                    >
                      Eliminar
                    </Button>,
                  ]
                : undefined
            }
          >
            <List.Item.Meta
              avatar={
                <Avatar
                  size={isMobile ? 48 : 64}
                  src={
                    <img
                      src={item.photo}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.src = '/avatar-placeholder.png';
                      }}
                    />
                  }
                />
              }
              title={
                <div className="user-title">
                  <Typography.Text className="user-name" strong ellipsis={{ tooltip: item.name }}>
                    {item.name}
                  </Typography.Text>

                  {isMobile && (
                    <Tooltip title="Eliminar">
                      <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        aria-label={`Eliminar ${item.name}`}
                        onClick={() => showDeleteConfirm(item.id, item.name)}
                      />
                    </Tooltip>
                  )}
                </div>
              }
              description={
                <Typography.Paragraph
                  className="user-desc"
                  type="secondary"
                  ellipsis={{ rows: 3, tooltip: item.description }}
                  style={{ margin: 0 }}
                >
                  {item.description}
                </Typography.Paragraph>
              }
            />
          </List.Item>
        )}
      />

      <Space
        style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}
        direction="vertical"
      >
        <Pagination
          current={page}
          total={total}
          pageSize={limit}
          onChange={onPageChange}
          showSizeChanger
          onShowSizeChange={onLimitChange}
          pageSizeOptions={[5, 10, 20]}
        />
      </Space>
    </div>
  );
};

export default UsersList;
