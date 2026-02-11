import * as yup from 'yup';
import { LoginFormData } from '../types/user-types';

export const loginValidationSchema = yup.object<LoginFormData>().shape({
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
});
