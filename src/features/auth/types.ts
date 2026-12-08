export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  name: string;
  lastName: string;
  email: string;
  password: string;
};

export type AuthResponse = {
  token: string;
};

export type User = {
  id: number;
  name: string;
  lastName: string;
  email: string;
};

export type UpdateProfileRequest = {
  name: string;
  lastName: string;
  email: string;
};
