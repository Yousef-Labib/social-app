// Shape of every response from the API: { success, message, data, meta }
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
  meta?: unknown;
}

export interface User {
  _id: string;
  name: string;
  username?: string;
  email?: string;
  photo?: string;
}

export interface Post {
  _id: string;
  body?: string;
  image?: string;
  user?: User;
  createdAt: string;
  likesCount?: number;
  commentsCount?: number;
}

export interface Comment {
  _id: string;
  content?: string;
  image?: string;
  user?: User;
  createdAt: string;
}

// data returned by POST /users/signin
export interface LoginData {
  token: string;
  user: User;
}
