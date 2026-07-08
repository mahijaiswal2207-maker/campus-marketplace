import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { COLLEGES } from '../constants/colleges';

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '', whatsapp: '', college: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/signup', form);
      login(data.token, data.user);
      toast.success('Account created! Welcome 🎉');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
        <div className="text-center mb-6">
          <span className="text-4xl">🎓</span>
          <h1 className="text-xl font-bold text-gray-900 mt-2">Create account</h1>
          <p className="text-sm text-gray-500 mt-1">Join your campus marketplace</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="label">Full Name *</label>
            <input name="name" value={form.name} onChange={handleChange}
              className="input-field" placeholder="Rahul Sharma" required />
          </div>
          <div>
            <label className="label">Email *</label>
            <input type="email" name="email" value={form.email} onChange={handleChange}
              className="input-field" placeholder="you@college.edu" required />
          </div>
          <div>
            <label className="label">Password *</label>
            <input type="password" name="password" value={form.password} onChange={handleChange}
              className="input-field" placeholder="Min. 6 characters" required />
          </div>
          <div>
            <label className="label">College *</label>
            <select name="college" value={form.college} onChange={handleChange}
              className="input-field" required>
              <option value="">Select your college</option>
              {COLLEGES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange}
                className="input-field" placeholder="9876543210" />
            </div>
            <div>
              <label className="label">WhatsApp</label>
              <input name="whatsapp" value={form.whatsapp} onChange={handleChange}
                className="input-field" placeholder="9876543210" />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full mt-1">
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-5">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 font-medium hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
