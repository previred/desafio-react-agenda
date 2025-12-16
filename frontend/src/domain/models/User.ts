/**
 * User model representing a contact in the application
 * @typedef {Object} User
 * @property {number|string} [id] - Unique identifier for the user (optional)
 * @property {string} name - Full name of the user
 * @property {string} description - Short description for the user (displayed on the list)
 * @property {string} photo - URL of the user's avatar/photo
 */
export interface User {
  id?: number | string;
  name: string;
  description: string;
  photo: string;
}
