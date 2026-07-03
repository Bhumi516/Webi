import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch {
      setError('Invalid email or password. Contact us if you need account access.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo title="Client Login" path="/login" noIndex />
      <section className="section-padding">
      <div className="container-max max-w-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">Client Login</h1>
          <p className="mt-2 text-slate-600">
            Access your project dashboard to view status and communicate with our team.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card mt-8 space-y-4">
          {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>}
          <div>
            <label className="label-field">Email</label>
            <input
              type="email"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="label-field">Password</label>
            <input
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Don't have login credentials?{' '}
          <Link to="/start-project" className="text-primary-600 hover:underline">
            Submit a project request
          </Link>{' '}
          and we'll set up your account.
        </p>
      </div>
    </section>
    </>
  );
}
