/**
 * Hook that provides a paginated list of users and helpers
 * @module application/hooks/useUsers
 * @param {number} initialPage - initial page number, defaults to 1
 * @param {number} initialLimit - initial page size, defaults to 10
 * @returns {Object} { users, loading, page, limit, total, setPage, setLimit, setQuery, reload }
 */
import { useEffect, useState, useCallback } from 'react';

import { User } from '../../domain/models/User';
import { UserApiAdapter } from '../../adapters/api/UserApiAdapter';

const adapter = new UserApiAdapter();

export const useUsers = (initialPage = 1, initialLimit = 10) => {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [query, setQuery] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState<number | undefined>(undefined);

  /**
   * Load users with current pagination / query
   */
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const resp = await adapter.list({ page, limit, query });
      setUsers(resp.data);
      if (resp.total) setTotal(resp.total);
    } catch (err) {
      console.error('Error loading users', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [page, limit, query]);

  useEffect(() => {
    load();
  }, [load]);

  return {
    users,
    loading,
    page,
    limit,
    total,
    setPage,
    setLimit,
    setQuery,
    reload: load
  };
};
