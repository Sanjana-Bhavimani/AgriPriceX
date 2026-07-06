import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Lock, Eye, EyeOff, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { authService } from '../../services/services';
import toast from 'react-hot-toast';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token') || '';

  const [form, setForm] = useState({ newPassword: '', confirmPassword: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const strength = form.newPassword.length >= 10 ? 3 : form.newPassword.length >= 6 ? 2 : form.newPassword.length > 0 ? 1 : 0;
  const strengthColors = ['', 'bg-red-400', 'bg-yellow-400', 'bg-green-500'];
  const strengthLabels = ['', 'Weak', 'Good', 'Strong'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) { toast.error('Invalid or missing reset token'); return; }
    if (form.newPassword.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    if (form.newPassword !== form.confirmPassword) { toast.error('Passwords do not match'); return; }

    setLoading(true);
    try {
      await authService.resetPassword({ token, newPassword: form.newPassword });
      setDone(true);
      toast.success('Password reset successfully!');
      setTimeout(() => navigate('/login'), 2500);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset failed. Token may have expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-green-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/30">
                <Leaf className="w-6 h-6 text-white" />
              </div>
            </Link>
            <h1 className="mt-4 text-3xl font-extrabold text-gray-900 dark:text-white">Set New Password</h1>
            <p className="mt-2 text-gray-500 dark:text-gray-400">Choose a strong password for your account.</p>
          </div>

          {done ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card shadow-xl text-center py-10">
              <CheckCircle className="w-16 h-16 text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Password Changed!</h3>
              <p className="text-gray-500 text-sm mb-4">Redirecting you to login...</p>
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2.5 }}
                  className="h-full bg-primary-500 rounded-full" />
              </div>
            </motion.div>
          ) : !token ? (
            <div className="card shadow-xl text-center py-10">
              <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Invalid Link</h3>
              <p className="text-gray-500 text-sm mb-6">This reset link is missing a token. Please request a new one.</p>
              <Link to="/forgot-password" className="btn-primary">Request New Link</Link>
            </div>
          ) : (
            <div className="card shadow-xl">
              {/* Token indicator */}
              <div className="mb-5 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center gap-2 text-xs text-primary-700 dark:text-primary-400">
                <Lock className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">Token: <span className="font-mono">{token.slice(0, 16)}…</span></span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="label flex items-center gap-2">
                    <Lock className="w-4 h-4 text-primary-500" /> New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      className="input pr-12"
                      placeholder="Min. 6 characters"
                      value={form.newPassword}
                      onChange={e => setForm({ ...form, newPassword: e.target.value })}
                      required
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {form.newPassword && (
                    <div className="flex items-center gap-2 mt-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className={`h-1 flex-1 rounded-full transition-all ${i <= strength ? strengthColors[strength] : 'bg-gray-200'}`} />
                      ))}
                      <span className="text-xs text-gray-500">{strengthLabels[strength]}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="label flex items-center gap-2">
                    <Lock className="w-4 h-4 text-primary-500" /> Confirm Password
                  </label>
                  <input
                    type="password"
                    className={`input ${form.confirmPassword && form.newPassword !== form.confirmPassword ? 'border-red-400' : ''}`}
                    placeholder="Repeat new password"
                    value={form.confirmPassword}
                    onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                    required
                  />
                  {form.confirmPassword && form.newPassword !== form.confirmPassword && (
                    <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                  )}
                </div>

                <button id="reset-submit-btn" type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
                  {loading
                    ? <><Loader2 className="w-5 h-5 animate-spin" /> Resetting...</>
                    : <><Lock className="w-5 h-5" /> Reset Password</>
                  }
                </button>
              </form>

              <div className="mt-5 text-center">
                <Link to="/forgot-password" className="text-sm text-gray-500 hover:text-primary-600 transition-colors">
                  ← Request a new link instead
                </Link>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
