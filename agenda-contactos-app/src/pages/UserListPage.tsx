import React, { useState, useContext, useEffect } from "react";
import { Button, Pagination, Typography } from "antd";
import { UserContext } from "../context/UserContext";
import UserList from "../components/UserList";
import UserDrawerForm from "../components/UserDrawerForm";
import SearchBar from "../components/SearchBar";

const { Title } = Typography;

const UserListPage: React.FC = () => {
    const { fetchUsers, totalUsers, setPage, currentPage } = useContext(UserContext) || {};
    const [drawerOpen, setDrawerOpen] = useState(false);

    // Llama a fetchUsers cuando la página actual cambia
    useEffect(() => {
        if (fetchUsers) {
            fetchUsers();
        }
    }, [fetchUsers, currentPage]);

    // Manejo de búsqueda
    const handleSearch = (query: string) => {
        if (fetchUsers) {
            fetchUsers(`&q=${query}`);
        }
    };

    // Manejo de cambio de página
    const handlePageChange = (page: number) => {
        if (setPage) {
            setPage(page);
        }
    };

    // Manejo de eliminación de usuarios
    const handleDelete = async (id: number | undefined) => {
        if (id === undefined) {
            console.error("ID no definido, no se puede eliminar");
            return;
        }

        try {
            // Llamada a la API para eliminar el usuario
            await fetch(`/api/users/${id}`, { method: "DELETE" });
            console.log(`Usuario con ID ${id} eliminado`);
            if (fetchUsers) {
                fetchUsers(); // Vuelve a cargar los usuarios
            }
        } catch (error) {
            console.error("Error eliminando usuario:", error);
        }
    };
    
    return (
        <div style={{ padding: 50 }}>
            <Title>Agenda Previred - Mi agenda de contactos laboral</Title>
            <Title level={4} type="secondary">Aquí podra encontrar o buscar todos sus contactos agregados, agregar nuevos contactos y eliminar contactos no deseados</Title>
            <Button
                type="primary"
                onClick={() => setDrawerOpen(true)}
                style={{ marginBottom: 16 }}
            >
                Agregar Contacto
            </Button>

            <SearchBar onSearch={handleSearch} />
            <UserList onDelete={handleDelete} />
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
                <Pagination
                    current={currentPage}
                    total={totalUsers}
                    pageSize={10}
                    onChange={handlePageChange}
                />
            </div>
            <UserDrawerForm open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        </div>
    );
};

export default UserListPage;
