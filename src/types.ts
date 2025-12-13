export interface User {
  id: number;
  name: string;
  description: string;
  photo: string;
}

export interface GetUsersOptions {
  page?: number;
  limit?: number;
  q?: string;
  sort?: keyof User | string;
  order?: 'asc' | 'desc';
}
