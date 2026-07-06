import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff, Loader2, CheckCircle, ShieldCheck, AlertTriangle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/services';
import toast from 'react-hot-toast';

const requirements = [
  { label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { label: 'Contains a number', test: (p) => /\d/.test(p) },
  { label: 'Contains a letter', test: (p) => /[a-zA-Z]/.test(p) },
  { label: 'Contains a special character', test: (p) => /[^a-zA-Z0-9]/.test(p) },
];

export default function AdminChangePassword() {
  const { user } = useAuth();
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [show, setShow] = useState({ current: false, new: false, confirm: false });
  const [saving, setSaving] = useState(false);

  const strength = requirements.filter(r => r.test(form.newPassword)).length;
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength];
  const strengthColor = ['', 'bg-red-500', 'bg-orange-400', 'bg-yellow-400', 'bg-green-500'][strength];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.currentPassword) { toast.error('Enter your current password'); return; }
    if (strength < 2) { toast.error('Please choose a stronger password'); return; }
    if (form.newPassword !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    if (form.newPassword === form.currentPassword) { toast.error('New password must be different from current'); return; }

    setSaving(true);
    try {
      await authService.changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      toast.success('Password changed successfully!');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setSaving(false);
    }
  };

  const toggle = (field) => setShow(s => ({ ...s, [field]: !s[field] }));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title flex items-center gap-2">
          <Lock className="w-6 h-6 text-primary-500" /> Change Password
        </h1>
        <p className="page-subtitle">Update your admin account password.</p>
      </div>

      {/* Admin Badge Card */}
      <div className="card flex items-center gap-4 border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-900/10">
        <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center text-white text-2xl font-extrabold flex-shrink-0 shadow-md">
          {user?.name?.[0]?.toUpperCase()}
        </div>
        <div>
          <h2 className="font-bold text-gray-900 dark:text-white">{user?.name}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
          <span className="inline-flex items-center gap-1 mt-1 text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2.5 py-0.5 rounded-full font-semibold">
            <ShieldCheck className="w-3 h-3" /> Administrator
          </span>
        </div>
      </div>

      {/* Security tip */}
      <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
        <AlertTriangle className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-blue-700 dark:text-blue-400">
          <strong>Admin accounts</strong> should use a strong, unique password not shared with any other services.
          We recommend at least 12 characters with mixed case, numbers, and symbols.
        </p>
      </div>

      {/* Form */}
      <div className="card shadow-lg">
        <h3 className="font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Lock className="w-5 h-5 text-primary-500" /> Update Password
        </h3>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Current Password */}
          <div>
            <label className="label">Current Password *</label>
            <div className="relative">
              <input
                type={show.current ? 'text' : 'password'}
                className="input pr-12"
                placeholder="Your current password"
                value={form.currentPassword}
                onChange={e => setForm({ ...form, currentPassword: e.target.value })}
                required
              />
              <button type="button" onClick={() => toggle('current')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                {show.current ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="h-px bg-gray-100 dark:bg-gray-800" />

          {/* New Password */}
          <div>
            <label className="label">New Password *</label>
            <div className="relative">
              <input
                type={show.new ? 'text' : 'password'}
                className="input pr-12"
                placeholder="Choose a strong password"
                value={form.newPassword}
                onChange={e => setForm({ ...form, newPassword: e.target.value })}
                required
              />
              <button type="button" onClick={() => toggle('new')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                {show.new ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {/* Strength Bar */}
            {form.newPassword && (
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-500">Strength</span>
                  <span className={`text-xs font-semibold ${strengthColor.replace('bg-', 'text-')}`}>
                    {strengthLabel}
                  </span>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= strength ? strengthColor : 'bg-gray-200 dark:bg-gray-700'}`} />
                  ))}
                </div>

                {/* Requirements checklist */}
                <div className="grid grid-cols-2 gap-1.5 mt-3">
                  {requirements.map(req => {
                    const passed = req.test(form.newPassword);
                    return (
                      <div key={req.label} className={`flex items-center gap-1.5 text-xs ${passed ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}`}>
                        <CheckCircle className={`w-3.5 h-3.5 flex-shrink-0 ${passed ? 'text-green-500' : 'text-gray-300'}`} />
                        {req.label}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="label">Confirm New Password *</label>
            <div className="relative">
              <input
                type={show.confirm ? 'text' : 'password'}
                className={`input pr-12 ${
                  form.confirmPassword && form.newPassword !== form.confirmPassword
                    ? 'border-red-400 focus:ring-red-400'
                    : form.confirmPassword && form.newPassword === form.confirmPassword
                    ? 'border-green-400 focus:ring-green-400'
                    : ''
                }`}
                placeholder="Repeat new password"
                value={form.confirmPassword}
                onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                required
              />
              <button type="button" onClick={() => toggle('confirm')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                {show.confirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {form.confirmPassword && form.newPassword !== form.confirmPassword && (
              <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Passwords do not match
              </p>
            )}
            {form.confirmPassword && form.newPassword === form.confirmPassword && (
              <p className="text-xs text-green-500 mt-1.5 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Passwords match
              </p>
            )}
          </div>

          <div className="pt-2">
            <button
              id="admin-change-password-btn"
              type="submit"
              disabled={saving || !form.currentPassword || !form.newPassword || !form.confirmPassword}
              className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {saving
                ? <><Loader2 className="w-5 h-5 animate-spin" /> Changing Password...</>
                : <><ShieldCheck className="w-5 h-5" /> Change Password</>
              }
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
