import { Link, useNavigate } from 'react-router-dom';
import registerImage from '../../../assets/images/register.png';
import LabeledInput from '../../../components/form-items/labeled-input';
import { RegisterFormData } from '../types/user-types';
import Button from '../../../components/form-items/button';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registerValidationSchema } from './register-validation-schema';

const Register = () => {
  const navigate = useNavigate();
  const {
    handleSubmit,
    register,
    formState: { errors, isValid },
    reset,
  } = useForm<RegisterFormData>({
    mode: 'onChange',
    resolver: yupResolver(registerValidationSchema),
  });
  // const { register: registerUser } = useAuth();

  const handleOnSubmit = async (formData: RegisterFormData) => {
    // try {
    //   await registerUser({
    //     email: formData.email,
    //     username: formData.username,
    //     password: formData.password,
    //     firstName: formData.firstName,
    //     lastName: formData.lastName,
    //   });
    //   console.log('Registration successful! You can now login.');
    //   navigate('/auth/login');
    //   // setTimeout(() => {
    //   //   navigate('/auth/login');
    //   // }, 2000);
    // } catch (error: any) {
    //   alert(error.response?.data?.error || 'Registration failed');
    // } finally {
    //   // setLoading(false);
    // }
  };
  return (
    <>
      <div className="text-4xl text-black">
        <img src={registerImage} className="w-full" />
        <h1 className="text-center font-bold text-2xl sm:text-3xl md:text-5xl m-8">
          Create your account
        </h1>
        <div className="max-w-2xl bg-white mt-10 p-3 mx-auto">
          <form onSubmit={handleSubmit(handleOnSubmit)}>
            <LabeledInput<RegisterFormData>
              label="FirstName"
              name="firstName"
              type="text"
              register={register}
              placeholder="Enter your firstName"
              required
              error={!!errors.firstName}
              errorMessage={errors.firstName?.message}
            />
            <LabeledInput<RegisterFormData>
              label="LastName"
              name="lastName"
              type="text"
              register={register}
              placeholder="Enter your lastName"
              required
              error={!!errors.lastName}
              errorMessage={errors.lastName?.message}
            />
            <LabeledInput<RegisterFormData>
              label="Email"
              name="email"
              type="email"
              register={register}
              placeholder="Enter your email"
              required
              error={!!errors.email}
              errorMessage={errors.email?.message}
            />
            <LabeledInput<RegisterFormData>
              label="Username"
              name="username"
              type="text"
              register={register}
              placeholder="Enter your username"
              required
              error={!!errors.username}
              errorMessage={errors.username?.message}
            />
            <LabeledInput<RegisterFormData>
              label="Password"
              name="password"
              type="password"
              register={register}
              placeholder="Enter your password"
              required
              error={!!errors.password}
              errorMessage={errors.password?.message}
            />
            <LabeledInput<RegisterFormData>
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              register={register}
              placeholder="Confirm your password"
              required
              error={!!errors.confirmPassword}
              errorMessage={errors.confirmPassword?.message}
            />
            <Button
              type="submit"
              className="w-full mt-11"
              label="Sign Up"
              onClick={() => {}}
            />
            <div className="w-full flex justify-center my-4">
              <Link
                className="text-[#4D7399] text-xl font-medium"
                to="/auth/login"
              >
                Already have an account? Log In
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Register;
