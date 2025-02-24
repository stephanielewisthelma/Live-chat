export const URL = 'http://localhost:8000/api'

export const room: string = "chatroom1";

export const newMessage = {
  userId: '',
  text: ''
}

export enum Role {
  USER,
  ADMIN
}

export interface JWT_User {
  id: string;
  name: string;
  role: Role;
  iat: number;
}


export const JWT_User_null =  {
  id: '',
  name: '',
  role: Role.USER,
  iat: 0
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


export interface WSmessage {
  message: string;
  sender: JWT_User;
  time: string;
}


export interface WS_User {
  socketId: string;
  user: JWT_User
}


export interface NewMessage {
  userId: string;
  text: string;
}