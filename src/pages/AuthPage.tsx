import { useState } from 'react';
import { login as apiLogin, register as apiRegister, getMe, type UserProfile } from '../api';
import { Button } from '../components/common/Button';

interface AuthPageProps {
  onNavigate?: (page: string, id?: string) => void;
  setUser?: (user: UserProfile | null) => void;
}

export function AuthPage({ onNavigate, setUser }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      let res;
      if (mode === 'login') {
        res = await apiLogin(email, password);
        localStorage.setItem('auth_token', res.token);
      } else {
        res = await apiRegister(email, password, name, phone);
        localStorage.setItem('auth_token', res.token);
      }
      // fetch user info and update App state
      const token = localStorage.getItem('auth_token') || '';
      let userInfo = null;
      try { userInfo = await getMe(token); } catch (_) { /* ignore */ }
      setUser?.(userInfo);
      onNavigate?.('home');
    } catch (err: any) {
      setError(err.message || 'Error');
    } finally { setLoading(false); }
  };

  return (
    <div className="bg-[#F5F6F7] min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <div className="flex gap-4 mb-6">
          <button className={`flex-1 py-2 ${mode==='login'? 'bg-[#0A9E4B] text-white' : 'bg-white'}`} onClick={() => setMode('login')}>Đăng nhập</button>
          <button className={`flex-1 py-2 ${mode==='register'? 'bg-[#0A9E4B] text-white' : 'bg-white'}`} onClick={() => setMode('register')}>Đăng ký</button>
        </div>

        <form onSubmit={submit}>
          {mode === 'register' && (
            <div className="mb-4">
              <label className="block text-sm mb-1">Họ và tên</label>
              <input value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 border rounded" />
            </div>
          )}

          {mode === 'register' && (
            <div className="mb-4">
              <label className="block text-sm mb-1">Số điện thoại</label>
              <input value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-3 py-2 border rounded" />
            </div>
          )}

          <div className="mb-4">
            <label className="block text-sm mb-1">Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" className="w-full px-3 py-2 border rounded" />
          </div>

          <div className="mb-4">
            <label className="block text-sm mb-1">Mật khẩu</label>
            <input value={password} onChange={e => setPassword(e.target.value)} type="password" className="w-full px-3 py-2 border rounded" />
          </div>

          {error && <div className="text-red-500 mb-3">{error}</div>}

          <Button type="submit" variant="primary" disabled={loading}>
            {mode === 'login' ? 'Đăng nhập' : 'Đăng ký'}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default AuthPage;
