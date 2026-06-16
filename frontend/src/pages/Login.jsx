import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import * as authService from '../services/authService';

const Login = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const loading = toast.loading('Logging in...');
    try {
      await authService.login(data);
      toast.dismiss(loading);
      toast.success('Login OTP sent to your email');
      navigate('/verify-login', { state: { email: data.email } });
    } catch (err) {
      toast.dismiss(loading);
      toast.error(err?.response?.data?.message || err.message || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Email" type="email" {...register('email')} required />
        <Input label="Password" type="password" {...register('password')} required />
        <Button type="submit">Send OTP</Button>
      </form>
    </div>
  );
};

export default Login;
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import ErrorMessage from '../components/ui/ErrorMessage';
import Input from '../components/ui/Input';
import { ROUTES } from '../constants/appConstants';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || ROUTES.DASHBOARD;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values) => {
    setError('');

    try {
      login({
        token: 'demo-token',
        user: {
          name: 'Demo User',
          email: values.email,
        },
      });
      toast.success('Logged in successfully');
      navigate(from, { replace: true });
    } catch (authError) {
      setError(authError.message);
    }
  };

  return (
    <section className="mx-auto flex max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <div className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-950">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-600">Sign in to continue to your dashboard.</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          {error && <ErrorMessage message={error} />}

          <Input
            id="email"
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address',
              },
            })}
          />

          <Input
            id="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            error={errors.password?.message}
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
          />

          <Button type="submit" className="w-full" isLoading={isSubmitting}>
            Login
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Need an account?{' '}
          <Link className="font-semibold text-slate-950" to={ROUTES.REGISTER}>
            Register
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
