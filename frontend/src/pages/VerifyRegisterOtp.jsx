import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import * as authService from '../services/authService';
import { useAuth } from '../hooks/useAuth';

const VerifyRegisterOtp = () => {
  const { register, handleSubmit } = useForm();
  const location = useLocation();
  const navigate = useNavigate();
  const { saveAuth } = useAuth();

  const onSubmit = async (data) => {
    const payload = { email: data.email || location.state?.email, otp: data.otp };
    const loading = toast.loading('Verifying OTP...');
    try {
      const { data: res } = await authService.verifyRegisterOtp(payload);
      toast.dismiss(loading);
      toast.success('Verified!');
      saveAuth(res.token, res.user);
      navigate('/dashboard');
    } catch (err) {
      toast.dismiss(loading);
      toast.error(err?.response?.data?.message || err.message || 'Verification failed');
    }
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <h2 className="text-2xl font-semibold mb-4">Verify Registration OTP</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Email" {...register('email')} defaultValue={location.state?.email || ''} />
        <Input label="OTP" {...register('otp')} required />
        <Button type="submit">Verify</Button>
      </form>
    </div>
  );
};

export default VerifyRegisterOtp;
