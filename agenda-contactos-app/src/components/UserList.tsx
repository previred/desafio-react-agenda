import React, { useContext } from "react";
import { List, Avatar, Spin } from "antd";
import { DeleteOutlined } from '@ant-design/icons';
import { UserContext } from "../context/UserContext";

interface UserListProps {
    onDelete: (id: number) => void;
}

const UserList: React.FC<UserListProps> = ({ onDelete }) => {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error("UserContext debe usarse dentro de un UserProvider.");
    }

    const { users, loading } = context;

    if (loading) {
        return <Spin size="large" style={{ display: "block", margin: "50px auto" }} />;
    }

    return (
        <List
            itemLayout="horizontal"
            dataSource={users}
            renderItem={(user) => (
                <List.Item
                    actions={[
                        user.id !== undefined && (
                            <a
                                onClick={() => {
                                    if (user.id !== undefined) {
                                        onDelete(user.id);
                                    }
                                }}
                            >
                                <DeleteOutlined />
                            </a>
                        ),
                    ]}
                >
                    <List.Item.Meta
                        avatar={<Avatar src={user.photo} />}
                        title={user.name}
                        description={user.description}
                    />
                </List.Item>
            )}
        />
    );
};

export default UserList;
