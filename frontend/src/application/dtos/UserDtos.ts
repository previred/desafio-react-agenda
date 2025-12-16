/**
 * DTOs used at the application boundary for User payloads
 * These represent the JSON shapes expected by the backend API
 * @module application/dtos/UserDtos
 */

/**
 * Payload to create a new user
 * @typedef {Object} CreateUserDto
 * @property {string} name
 * @property {string} description
 * @property {string} photo - URL
 */
export type CreateUserDto = {
  name: string;
  description: string;
  photo: string;
};

/**
 * Partial payload for updating a user
 * @typedef {Object} UpdateUserDto
 */
export type UpdateUserDto = Partial<CreateUserDto>;

/**
 * DTO representing a user returned by the API
 * @typedef {CreateUserDto & { id?: number|string }} UserDto
 */
export type UserDto = CreateUserDto & { id?: number | string };
