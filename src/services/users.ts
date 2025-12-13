import api from './api';
import type { User, GetUsersOptions } from '../types';

/**
 * Fetches users from the API using json-server query params
 * @param {GetUsersOptions} options - Pagination and query options
 * @returns {Promise<{data: User[]; total: number}>}
 */
export const getUsers = async ({ page = 1, limit = 10, q, sort, order }: GetUsersOptions = {}) => {
  // json-server uses _page and _limit for pagination and q for search
  const params: Record<string, string | number> = {
    _page: page,
    _limit: limit,
    _sort: sort || 'id',
    _order: order || 'desc',
  };
  if (q) params.q = q;

  const response = await api.get<User[]>('/users', { params });
  const total = Number(response.headers['x-total-count'] || response.data.length);
  return { data: response.data, total };
};

/**
 * Creates a user in the API
 * @param {Omit<User, 'id'>} payload - Payload to create the user
 * @returns {Promise<User>}
 */
export const createUser = async (payload: Omit<User, 'id'>) => {
  const response = await api.post<User>('/users', payload);
  return response.data;
};

/**
 * Deletes a user by id
 * @param {number} id - user id to delete
 */
export const deleteUser = async (id: number) => {
  await api.delete(`/users/${id}`);
};
