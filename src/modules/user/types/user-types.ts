export type User = {
  id?: string;
  email: string;
  password: string;
  username: string;
  firstName: string;
  lastName: string;
  role?: 'Admin' | 'User';
};

export type LoginFormData = Pick<User, 'email' | 'password'>;

export type RegisterFormData = Pick<
  User,
  'username' | 'email' | 'firstName' | 'lastName' | 'password'
> & {
  confirmPassword: User['password'];
};

export type UpdateFormData = { id: User['id'] } & Partial<Omit<User, 'id'>>;
