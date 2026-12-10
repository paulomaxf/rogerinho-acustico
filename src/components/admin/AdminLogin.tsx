import { useState, type FormEvent } from 'react';
import { verifyAdminCredentials, createAdminSession } from './AdminStorage';

interface AdminLoginProps {
  onLogin: () => void;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    if (verifyAdminCredentials(email, password)) {
      createAdminSession(email);
      onLogin();
    } else {
      setError('E-mail ou senha incorretos');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-stage-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="card-stage p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-500 to-crimson-500 flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m10 0h-10m4-7a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h1 className="font-display text-3xl font-bold text-white">Painel Admin</h1>
            <p className="text-stage-400 mt-2">Rogerinho Show</p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 text-sm" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stage-300 mb-1">E-mail</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-stage-800 border border-stage-700 text-white placeholder-stage-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                placeholder="psmaximo0008@gmail.com"
                required
                autoComplete="email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-stage-300 mb-1">Senha</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-stage-800 border border-stage-700 text-white placeholder-stage-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                placeholder="maxf@1575"
                required
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <p className="mt-6 text-center text-stage-500 text-sm">
            Credenciais: psmaximo0008@gmail.com / maxf@1575
          </p>
        </div>
      </div>
    </div>
  );
}