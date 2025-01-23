import { createContext } from 'react';
import { UserInterface } from '../interface/user';
import { UserHttpClientHookInterface } from '../interface/hooks/user_http_client_hook_interface';
import { PaginationInterface } from '../interface/pagination_interface';

type UsersContextType = {
    addUser: boolean;
    setAddUser: React.Dispatch<React.SetStateAction<boolean>>;
    users: UserInterface[];
    totalUsers: number,
    getUsersPaginated: UserHttpClientHookInterface['getUsersPaginated'];
    createUser: UserHttpClientHookInterface['createUser'];
    deleteUser: UserHttpClientHookInterface['deleteUser'];
    isLoading: boolean;
    pagination: PaginationInterface;
    setPagination: React.Dispatch<React.SetStateAction<PaginationInterface>>;
};

export const UsersContext = createContext<UsersContextType | undefined>(undefined);