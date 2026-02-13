import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/useToast';
import { useTransition } from 'react';
import { Stethoscope } from 'lucide-react';
import Card from '@/components/common/Card';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');
    
    startTransition(async () => {
      try {
        await login(email, password);
        showToast('Welcome back!', 'success');
        navigate('/dashboard', { replace: true });
      } catch (error) {
        showToast(error.message || 'Invalid credentials', 'error');
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-xl mb-4">
            <Stethoscope className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">ClinicPro</h1>
          <p className="text-gray-600">Modern Clinic Management System</p>
        </div>
        
        <Card padding={false} className="overflow-hidden">
          <div className="p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Welcome back
            </h2>
            <p className="text-gray-600 mb-6">
              Please sign in to your account
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Email"
                type="email"
                name="email"
                placeholder="admin@clinic.com"
                required
                autoComplete="email"
                defaultValue="admin@clinic.com" // Pre-fill demo
              />
              
              <Input
                label="Password"
                type="password"
                name="password"
                placeholder="••••••••"
                required
                autoComplete="current-password"
                defaultValue="password" // Pre-fill demo
              />
              
              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={isPending}
              >
                {isPending ? 'Signing in...' : 'Sign in'}
              </Button>
            </form>
          </div>
          
          <div className="px-8 py-4 bg-gray-50 border-t border-gray-100">
            <p className="text-sm text-gray-600 text-center">
              Demo credentials are pre-filled
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;