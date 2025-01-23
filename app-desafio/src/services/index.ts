import axios from 'axios';
import {User} from '../types';

const BASE_URL = 'http://localhost:9000/api';

export const getUsersService = async (
  page: number,
  limit: number,
  searchQuery?: string,
): Promise<{ data: User[]; total: number }> => {
  const response = await axios.get(`${BASE_URL}/users`, {
    params: {
      _page: page,
      _limit: limit,
      q: searchQuery,
    },
  });
  const total = parseInt(response.headers['x-total-count'], 10);
  return {
    data: response.data,
    total: total,
  };
};

export const getUserService = async (id: number): Promise<User> => {
  const response = await axios.get(`${BASE_URL}/users/${id}`);
  return response.data;
};

export const createUserService = async (user: User): Promise<User> => {
  const response = await axios.post(`${BASE_URL}/users`, user);
  return response.data;
};

export const deleteUserService = async (id: number): Promise<User> => {
  const response = await axios.delete(`${BASE_URL}/users/${id}`);
  return response.data;
};