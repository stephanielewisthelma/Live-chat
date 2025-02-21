export const URL = 'http://localhost:8000/api'

export interface JWT_User {
  id: string;
  name: string;
  role: 'USER' | 'ADMIN';
  iat: number;
}


export interface SplitObj {
  id: string;
  name: string;
  message: string;
}


export interface CreateUser {
  name: string;
  email: string;
  password: string;
}