import { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../types';
import * as usersApi from '../services/users';
import { Action, State } from './types/contextTypes';

const initialState: State = {
  users: [],
  loading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 6,
  q: '',
};

const UsersContext = createContext<{
  state: State;
  reload: () => Promise<void>;
  setPage: (p: number) => void;
  setLimit: (l: number) => void;
  setQ: (q: string) => void;
  addUser: (payload: Omit<User, 'id'>) => Promise<void>;
  deleteUser: (id: number) => Promise<void>;
}>({} as any);

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'LOADING':
      return { ...state, loading: true, error: null };
    case 'SET_USERS':
      return { ...state, users: action.payload.users, total: action.payload.total, loading: false };
    case 'SET_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'SET_PAGE':
      return { ...state, page: action.payload };
    case 'SET_LIMIT':
      return { ...state, limit: action.payload };
    case 'SET_Q':
      return { ...state, q: action.payload };
    case 'ADD_USER':
      return { ...state, users: [action.payload, ...state.users], total: state.total + 1 };
    case 'DELETE_USER':
      return {
        ...state,
        users: state.users.filter((u) => u.id !== action.payload),
        total: state.total - 1,
      };
    default:
      return state;
  }
};

/**
 * UsersProvider
 * Encapsulates interactions with user-related APIs and exposes state/actions via Context
 * - handles pagination, search, CRUD operations and basic error handling
 */
export const UsersProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  /**
   * Reloads the current page data according to state.page, state.limit and state.q
   */
  const reload = async () => {
    try {
      dispatch({ type: 'LOADING' });
      const { data, total } = await usersApi.getUsers({
        page: state.page,
        limit: state.limit,
        q: state.q || undefined,
      });
      dispatch({ type: 'SET_USERS', payload: { users: data, total } });
    } catch (error: any) {
      dispatch({ type: 'SET_ERROR', payload: error?.message || 'Error de red' });
    }
  };

  useEffect(() => {
    reload();
  }, [state.page, state.limit, state.q]);

  const setPage = (p: number) => dispatch({ type: 'SET_PAGE', payload: p });
  const setLimit = (l: number) => dispatch({ type: 'SET_LIMIT', payload: l });
  const setQ = (q: string) => dispatch({ type: 'SET_Q', payload: q });

  /**
   * Adds a user, keeps the generated id from the server and updates local state
   */
  const addUser = async (payload: Omit<User, 'id'>) => {
    try {
      dispatch({ type: 'LOADING' });
      const newUser = await usersApi.createUser(payload);
      dispatch({ type: 'ADD_USER', payload: newUser });
    } catch (error: any) {
      dispatch({ type: 'SET_ERROR', payload: error?.message || 'Error creando usuario' });
    }
  };

  /**
   * Deletes a user and updates local state if success
   */
  const deleteUserById = async (id: number) => {
    try {
      await usersApi.deleteUser(id);
      dispatch({ type: 'DELETE_USER', payload: id });
    } catch (error: any) {
      dispatch({ type: 'SET_ERROR', payload: error?.message || 'Error eliminando usuario' });
    }
  };

  return (
    <UsersContext.Provider
      value={{ state, reload, setPage, setLimit, setQ, addUser, deleteUser: deleteUserById }}
    >
      {children}
    </UsersContext.Provider>
  );
};

export const useUsersContext = () => useContext(UsersContext);
