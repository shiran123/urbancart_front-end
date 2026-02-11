import { Link, Navigate, useNavigate } from 'react-router-dom';
import loginImage from '../../../assets/images/login.png';
import LabeledInput from '../../../components/form-items/labeled-input';
import { LoginFormData } from '../types/user-types';
import Button from '../../../components/form-items/button';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginValidationSchema } from './login-validation-schema';
// import { useAuth } from '../../../hooks/useAuth';

const Login = () => {
  const navigate = useNavigate();
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors, isValid },
  } = useForm<LoginFormData>({
    mode: 'onChange',
    resolver: yupResolver(loginValidationSchema),
  });
  // const { login } = useAuth();

  const handleOnSubmit = async (formData: LoginFormData) => {
    // try {
    //   await login(formData.email, formData.password);
    //   navigate('/products');
    // } catch (error: any) {
    //   alert(error.response?.data?.error || 'Login failed');
    // } finally {
    //   // setLoading(false);
    // }
  };

  return (
    <>
      <div className="text-4xl text-black">
        <img src={loginImage} className="w-full" />
        <h1 className="text-center font-bold text-2xl sm:text-3xl md:text-5xl m-8">
          Welcome back
        </h1>
        <div className="max-w-2xl bg-white mt-10 p-3 mx-auto">
          <form onSubmit={handleSubmit(handleOnSubmit)}>
            <LabeledInput<LoginFormData>
              label="Email"
              name="email"
              type="email"
              placeholder="Enter your email"
              register={register}
              required
              error={!!errors.email}
              errorMessage={errors.email?.message}
            />
            <LabeledInput<LoginFormData>
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              register={register}
              required
              error={!!errors.password}
              errorMessage={errors.password?.message}
            />
            <div className="w-full flex justify-end">
              <Link
                className="text-[#4D7399] text-xl font-medium"
                to="/passwordreset"
              >
                Forgot Password?
              </Link>
            </div>
            <Button
              type="submit"
              className="w-full mt-4"
              label="Login"
              onClick={() => {}}
              // disabled={isLoading}
            />
            <div className="w-full flex justify-center my-4">
              <Link
                className="text-[#4D7399] text-xl font-medium"
                to="/auth/register"
              >
                Don't have an account? Sign Up
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
