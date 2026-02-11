import * as yup from 'yup';
import { RegisterFormData } from '../types/user-types';

export const registerValidationSchema = yup.object<RegisterFormData>().shape({
  firstName: yup.string().required('FirstName is required'),
  lastName: yup.string().required('LastName is required'),
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  username: yup.string().required('Username is required'),
  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
  confirmPassword: yup
    .string()
    .required('Confirm password is required')
    .min(6, 'Confirm password must be at least 6 characters'),
});
