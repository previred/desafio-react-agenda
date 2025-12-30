/**
 * Users application context and provider
 * Provides user listing, pagination and CRUD operations to the UI
 * @module application/context/UsersContext
 */
import React, { createContext, useCallback, useEffect, useState, useMemo } from 'react';

import { User } from '../../domain/models/User';

import { UserApiAdapter } from '../../adapters/api/UserApiAdapter';

/**
 * Context value shape for users features
 * @typedef {Object} UsersContextValue
 * @property {User[]} users - Current page of users
 * @property {boolean} loading - Whether the list is loading
 * @property {number} page - Current page index (1-based)
 * @property {number} limit - Page size
 * @property {number} [total] - Total number of users (if provided by API)
 * @property {string} [query] - Current search query
 * @property {Function} setPage - Change current page
 * @property {Function} setLimit - Change page size
 * @property {Function} setQuery - Change search query
 * @property {Function} reload - Reload current page
 * @property {Function} createUser - Create a user and reload
 * @property {Function} updateUser - Update a user and reload
 * @property {Function} deleteUser - Delete a user and reload
 * @property {Function} getById - Get a single user by id
 */
export type UsersContextValue = {
  users: User[];
  loading: boolean;
  page: number;
  limit: number;
  total?: number;
  query?: string;
  setPage: (p: number) => void;
  setLimit: (l: number) => void;
  setQuery: (query?: string) => void;
  reload: () => Promise<void>;
  createUser: (u: User) => Promise<User>;
  updateUser: (id: number | string, u: User) => Promise<User>;
  deleteUser: (id: number | string) => Promise<void>;
  getById: (id: number | string) => Promise<User>;
};

const adapter = new UserApiAdapter();

export const UsersContext = createContext<UsersContextValue | undefined>(undefined);

export const UsersProvider: React.FC = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [query, setQuery] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState<number | undefined>(undefined);

  /**
   * Load users from repository with current page/limit/query
   * This function toggles the loading flag while fetching
   */
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const resp = await adapter.list({ page, limit, query });
      // Ensure we always set total (including 0)
      const totalResp = resp.total ?? 0;
      setTotal(totalResp);

      // If current page is out of range after the data change, move to the last available page
      const maxPage = Math.max(1, Math.ceil(totalResp / limit || 1));
      if (page > maxPage) {
        setPage(maxPage);
        // returning here: changing page will trigger load() again via effect
        return;
      }

      setUsers(resp.data);
    } finally {
      setLoading(false);
    }
  }, [page, limit, query]);

  // load when pagination or query change
  useEffect(() => {
    load();
  }, [load]);

  /**
   * Manual reload wrapper
   * @returns {Promise<void>}
   */
  const reload = useCallback(async () => load(), [load]);

  /**
   * Create a user and refresh the current list
   * @param {User} u
   * @returns {Promise<User>}
   */
  const createUser = useCallback(async (u: User) => {
    const created = await adapter.create(u);
    await reload();
    return created;
  }, [reload]);

  /**
   * Update a user and refresh the current list
   * @param {number|string} id
   * @param {User} u
   * @returns {Promise<User>}
   */
  const updateUser = useCallback(async (id: number | string, u: User) => {
    const updated = await adapter.update(id, u);
    await reload();
    return updated;
  }, [reload]);

  /**
   * Delete a user and refresh the current list
   * @param {number|string} id
   * @returns {Promise<void>}
   */
  const deleteUser = useCallback(async (id: number | string) => {
    await adapter.delete(id);
    await reload();
  }, [reload]);

  /**
   * Get a single user by id (no reload)
   * @param {number|string} id
   * @returns {Promise<User>}
   */
  const getById = useCallback((id: number | string) => adapter.getById(id), []);

  // keep a stable object for context
  const value = useMemo(
    () => ({ users, loading, page, limit, total, query, setPage, setLimit, setQuery, reload, createUser, updateUser, deleteUser, getById }),
    [users, loading, page, limit, total, query, setPage, setLimit, setQuery, reload, createUser, updateUser, deleteUser, getById]
  );

  return <UsersContext.Provider value={value}>{children}</UsersContext.Provider>;
};

export default UsersProvider;
