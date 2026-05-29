import React, { useState } from 'react';
import { useAuth } from '../../AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';
import { Lock } from 'lucide-react';

export function AdminLogin() {
  const [error, setError] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleGoogleLogin = async () => {
    const success = await login();
    if (success) {
      navigate('/admin');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow border border-gray-200">
        <div>
          <div className="mx-auto h-12 w-12 bg-tea-green/10 rounded-full flex items-center justify-center">
            <Lock className="text-tea-green" size={24} />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Đăng nhập Quản trị
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sử dụng tài khoản Google để đăng nhập
          </p>
        </div>
        
        <div className="mt-8 space-y-6">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded text-sm text-center">
              Đăng nhập thất bại.
            </div>
          )}

          <div>
            <button
              onClick={handleGoogleLogin}
              className="group relative w-full flex justify-center py-2 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-tea-green"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5 mr-2" />
              Đăng nhập với Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

