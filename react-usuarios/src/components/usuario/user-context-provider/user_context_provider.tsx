import React, { useState } from "react";
import { UsersContext } from "../../../store/UsersContext";
import { UserInterface } from "../../../interface/user";
import { useUserHttpClient } from "../../../hooks/useUserHttpClient";
import { UserHttpClientHookInterface } from "../../../interface/hooks/user_http_client_hook_interface";
import { PaginationInterface } from "../../../interface/pagination_interface";
import { ApiException } from "../../../adapters/api/errors/api_exception";

export const UserContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [pagination, setPagination] = useState<PaginationInterface>({
        page: 1,
        limit: 10,
        search: '',
        sort: 'id',
        order: 'desc'
    });
    const [addUser, setAddUser] = useState(false);
    const [users, setUsers] = useState<UserInterface[]>([]);
    const [totalUsers, setTotalUsers] = useState<number>(0);
    const [isLoading, setIsLoading] = useState(false);
    const {
        getUsersPaginated: getUsersPaginatedApi,
        createUser: createUserApi,
        deleteUser: deleteUserApi
    } = useUserHttpClient()
  
    const getUsersPaginated = React.useCallback<UserHttpClientHookInterface['getUsersPaginated']>(async (newPagination) => {
        return new Promise((resolve, reject) => {
            setIsLoading(true);
            getUsersPaginatedApi(newPagination).then((res) => {
                setUsers(res.users);
                setTotalUsers(res.total);
                return resolve(res);
            }).catch((error) => {
                if (error instanceof ApiException) return reject(error)
                return reject(new Error('Error en paginación'))
            }).finally(() => {
                setIsLoading(false);
            })
        })
    }, [getUsersPaginatedApi])
  
    const createUser = React.useCallback<UserHttpClientHookInterface['createUser']>((user) => {
        return new Promise((resolve, reject) => {
            setIsLoading(true);
            createUserApi(user).then((res) => {
                setAddUser(false)
                getUsersPaginated(pagination)
                resolve(res)
            }).catch((error) => {
                if (error instanceof ApiException) return reject(error)
                return reject(new Error('Error al crear contacto'))
            }).finally(() => {
                setIsLoading(false);
            })
        })
    }, [createUserApi, getUsersPaginated, pagination])
  
    const deleteUser = React.useCallback<UserHttpClientHookInterface['deleteUser']>((user) => {
        return new Promise((resolve, reject) => {
            setIsLoading(true);
            deleteUserApi(user).then((res) => {
                getUsersPaginated(pagination)
                resolve(res)
            }).catch((error) => {
                if (error instanceof ApiException) return reject(error)
                return reject(new Error('Error al eliminar contacto'))
            }).finally(() => {
                setIsLoading(false);
            })
        })
    }, [deleteUserApi, getUsersPaginated, pagination])

    const userContext = React.useMemo(() => ({
        addUser,
        setAddUser,
        users,
        totalUsers,
        getUsersPaginated,
        createUser,
        deleteUser,
        pagination,
        setPagination,
        isLoading,
    }), [
        addUser,
        users,
        totalUsers,
        getUsersPaginated,
        createUser,
        deleteUser,
        pagination,
        isLoading,
    ]);
  
    return (
        <UsersContext.Provider value={userContext}>
            {children}
        </UsersContext.Provider>
    );
};
