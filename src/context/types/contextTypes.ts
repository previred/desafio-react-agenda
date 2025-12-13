import { User } from '../../types';

// Define types for the context state
export interface State {
  users: User[];
  loading: boolean;
  error?: string | null;
  total: number;
  page: number;
  limit: number;
  q: string;
}

export type Action =
  | { type: 'LOADING' }
  | { type: 'SET_USERS'; payload: { users: User[]; total: number } }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'SET_LIMIT'; payload: number }
  | { type: 'SET_Q'; payload: string }
  | { type: 'ADD_USER'; payload: User }
  | { type: 'DELETE_USER'; payload: number };
