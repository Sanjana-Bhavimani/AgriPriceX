import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Mail, ArrowLeft, Loader2, CheckCircle, Copy, ExternalLink } from 'lucide-react';
import { authService } from '../../services/services';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // { success, devToken }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) { toast.error('Please enter your email'); return; }
    setLoading(true);
    try {
      const res = await authService.forgotPassword(email);
      setResult(res.data);
      toast.success('Request submitted!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const copyToken = (token) => {
    navigator.clipboard.writeText(token);
    toast.success('Token copied!');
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
            <h1 className="mt-4 text-3xl font-extrabold text-gray-900 dark:text-white">Forgot Password?</h1>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Enter your email and we'll send you a reset link.
            </p>
          </div>

          {!result ? (
            <div className="card shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="label flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary-500" /> Email address
                  </label>
                  <input
                    id="forgot-email"
                    type="email"
                    className="input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>

                <button id="forgot-submit-btn" type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
                  {loading
                    ? <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</>
                    : <><Mail className="w-5 h-5" /> Send Reset Link</>
                  }
                </button>
              </form>

              <div className="mt-5 text-center">
                <Link to="/login" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-600 transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Back to Login
                </Link>
              </div>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card shadow-xl">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-9 h-9 text-primary-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Request Submitted!</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{result.message}</p>
              </div>

              {/* Dev Mode: show token directly if email isn't configured */}
              {result.devToken && (
                <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-2 flex items-center gap-1">
                    ⚠️ Dev Mode — Email not configured
                  </p>
                  <p className="text-xs text-amber-600 dark:text-amber-500 mb-3">{result.devNote}</p>

                  <div className="flex items-center gap-2 bg-white dark:bg-gray-900 rounded-lg p-2 border border-amber-200 dark:border-amber-700">
                    <span className="text-xs text-gray-700 dark:text-gray-300 flex-1 truncate font-mono">{result.devToken}</span>
                    <button
                      onClick={() => copyToken(result.devToken)}
                      className="p-1.5 rounded text-amber-600 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors flex-shrink-0"
                      title="Copy token"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>

                  <Link
                    to={`/reset-password?token=${result.devToken}`}
                    className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-semibold text-sm transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Go to Reset Password Page
                  </Link>
                </div>
              )}

              <div className="mt-5 text-center">
                <Link to="/login" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-600 transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Back to Login
                </Link>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
