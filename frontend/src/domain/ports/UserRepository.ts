import { User } from '../models/User';

/**
 * Parameters used when listing users (pagination / search)
 * @typedef {Object} ListParams
 * @property {number} [page] - Page number (1-based)
 * @property {number} [limit] - Number of items per page
 * @property {string} [query] - Search query (filters by name/description)
 */
export type ListParams = { page?: number; limit?: number; query?: string };

/**
 * Repository port interface for user persistence operations
 * This defines the operations the domain expects from any persistence adapter
 * @interface UserRepository
 */
export interface UserRepository {
  /**
   * List users with optional pagination and search
   * @param {ListParams} [params]
   * @returns {Promise<{data: User[]; total?: number}>}
   */
  list(params?: ListParams): Promise<{ data: User[]; total?: number }>;

  /**
   * Get a single user by id
   * @param {number|string} id
   * @returns {Promise<User>}
   */
  getById(id: number | string): Promise<User>;

  /**
   * Create a new user
   * @param {User} user
   * @returns {Promise<User>} created user
   */
  create(user: User): Promise<User>;

  /**
   * Update an existing user
   * @param {number|string} id
   * @param {User} user
   * @returns {Promise<User>} updated user
   */
  update(id: number | string, user: User): Promise<User>;

  /**
   * Delete a user by id
   * @param {number|string} id
   * @returns {Promise<void>}
   */
  delete(id: number | string): Promise<void>;
}
