/**
 * Adapter that implements UserRepository using the REST API.
 * Responsible for mapping between application DTOs and domain models
 * and performing all HTTP requests to the backend.
 * @class UserApiAdapter
 */
import http from '../../services/http';

import { User } from '../../domain/models/User';
import { UserRepository, ListParams } from '../../domain/ports/UserRepository';

import { CreateUserDto, UpdateUserDto, UserDto } from '../../application/dtos/UserDtos';

export class UserApiAdapter implements UserRepository {
  /**
   * List users from API with pagination and optional search
   * @param {ListParams} [params]
   * @returns {Promise<{data: User[]; total?: number}>}
   */
  async list(params?: ListParams) {
    // Map friendly params to json-server expected params (_page, _limit, q)
    const httpParams: { _page?: number; _limit?: number; q?: string } = {};
    if (params) {
      if (params.page) httpParams._page = params.page;
      if (params.limit) httpParams._limit = params.limit;
      if ((params as any).query) httpParams.q = (params as any).query;
    }

    const resp = await http.get<UserDto[]>('/users', { params: httpParams });
    // json-server returns X-Total-Count header when paginated
    const total = parseInt(resp.headers['x-total-count'] || '0', 10);
    // map dto to domain model (they are structurally the same here)
    return { data: resp.data as User[], total };
  }

  /**
   * Get a single user by id from the API
   * @param {number|string} id
   * @returns {Promise<User>}
   */
  async getById(id: number | string) {
    const resp = await http.get<UserDto>(`/users/${id}`);
    return resp.data as User;
  }

  /**
   * Create a new user via API
   * @param {User} user
   * @returns {Promise<User>} created user
   */
  async create(user: User) {
    const payload: CreateUserDto = { name: user.name, description: user.description, photo: user.photo };
    const resp = await http.post<UserDto>('/users', payload);
    return resp.data as User;
  }

  /**
   * Update an existing user via API
   * @param {number|string} id
   * @param {User} user
   * @returns {Promise<User>} updated user
   */
  async update(id: number | string, user: User) {
    const payload: UpdateUserDto = { name: user.name, description: user.description, photo: user.photo };
    const resp = await http.put<UserDto>(`/users/${id}`, payload);
    return resp.data as User;
  }

  /**
   * Delete a user via API
   * @param {number|string} id
   * @returns {Promise<void>}
   */
  async delete(id: number | string) {
    await http.delete(`/users/${id}`);
  }
}
