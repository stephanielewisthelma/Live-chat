export const URL = 'http://localhost:8000/api'

export const room: string = "chatroom1";


export enum Role {
  USER,
  ADMIN
}

export enum Colour {
  Green,
  Blue,
  Red,
  Pink,
  Purple
}

export interface JWT_User {
  id: string;
  name: string;
  role: Role;
  thumbnail: string;
  iat: number;
}


export const JWT_User_null =  {
  id: '',
  name: '',
  role: Role.USER,
  thumbnail: '',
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


export interface DB_Message {
  id: string;
  text: string;
  userId: string;
  room: string;
  edited: boolean;
  createdAt: Date;
  updatedAt: Date;
  user: DB_User
}


export interface DB_User {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  name: string;
  email: string;
  password: string;
  verified: boolean;
  otp: string | null;
  otpExpiry: Date | null;
  colour: Colour;
  image: string | null;
  role: Role;
}


export interface WS_User {
  socketId: string;
  user: JWT_User
}


export interface NewMessage {
  userId: string;
  text: string;
}