import React, { createContext, useState, useCallback, ReactNode } from "react";
import axios from "axios";

export interface User {
    id?: number;
    name: string;
    description: string;
    photo: string;
}

interface UserContextProps {
    users: User[];
    loading: boolean;
    fetchUsers: (queryParams?: string) => Promise<void>;
    currentPage: number;
    totalUsers: number;
    setPage: (page: number) => void;
}

export const UserContext = createContext<UserContextProps | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalUsers, setTotalUsers] = useState(0);

    const fetchUsers = useCallback(
        async (queryParams = "") => {
            setLoading(true);
            try {
                const response = await axios.get(`/api/users?_page=${currentPage}&_limit=10${queryParams}`);
                console.log("Usuarios cargados:", response.data);
                setUsers(response.data);
                setTotalUsers(Number(response.headers["x-total-count"]) || 0); // Obtener total del header
            } catch (error) {
                console.error("Error fetching users:", error);
            } finally {
                setLoading(false);
            }
        },
        [currentPage]
    );

    const setPage = (page: number) => {
        setCurrentPage(page);
    };

    return (
        <UserContext.Provider value={{ users, loading, fetchUsers, currentPage, totalUsers, setPage }}>
            {children}
        </UserContext.Provider>
    );
};
