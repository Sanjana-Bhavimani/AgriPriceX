import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Lock, Loader2, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/services';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [tab, setTab] = useState('profile');
  const [profileData, setProfileData] = useState({ name: user?.name || '', phone: user?.phone || '', location: user?.location || '' });
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [saving, setSaving] = useState(false);

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await authService.updateProfile(profileData);
      updateUser(res.data.user);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    } finally { setSaving(false); }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('Passwords do not match'); return;
    }
    setSaving(true);
    try {
      await authService.changePassword({ currentPassword: passwordData.currentPassword, newPassword: passwordData.newPassword });
      toast.success('Password changed!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally { setSaving(false); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto space-y-6">
      <div className="page-header">
        <h1 className="page-title flex items-center gap-2"><User className="w-6 h-6 text-primary-500" /> Profile</h1>
      </div>

      {/* Avatar Card */}
      <div className="card flex items-center gap-5">
        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center text-white text-3xl font-extrabold flex-shrink-0">
          {user?.name?.[0]?.toUpperCase()}
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user?.name}</h2>
          <p className="text-gray-500 dark:text-gray-400">{user?.email}</p>
          <span className="badge badge-green mt-2">Active User</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-800">
        {[{ id: 'profile', label: 'Edit Profile' }, { id: 'password', label: 'Change Password' }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`px-6 py-3 text-sm font-semibold border-b-2 transition-colors ${
              tab === t.id ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'profile' ? (
        <div className="card">
          <form onSubmit={saveProfile} className="space-y-5">
            <div>
              <label className="label flex items-center gap-2"><User className="w-4 h-4 text-primary-500" /> Full Name</label>
              <input className="input" value={profileData.name} onChange={e => setProfileData({ ...profileData, name: e.target.value })} />
            </div>
            <div>
              <label className="label flex items-center gap-2"><Mail className="w-4 h-4 text-primary-500" /> Email</label>
              <input className="input bg-gray-50 dark:bg-gray-800" value={user?.email} disabled />
              <p className="text-xs text-gray-400 mt-1">Email cannot be changed.</p>
            </div>
            <div>
              <label className="label flex items-center gap-2"><Phone className="w-4 h-4 text-primary-500" /> Phone</label>
              <input className="input" placeholder="+91 98765..." value={profileData.phone} onChange={e => setProfileData({ ...profileData, phone: e.target.value })} />
            </div>
            <div>
              <label className="label flex items-center gap-2"><MapPin className="w-4 h-4 text-primary-500" /> Location</label>
              <input className="input" placeholder="Karnataka, India" value={profileData.location} onChange={e => setProfileData({ ...profileData, location: e.target.value })} />
            </div>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><CheckCircle className="w-4 h-4" /> Save Changes</>}
            </button>
          </form>
        </div>
      ) : (
        <div className="card">
          <form onSubmit={changePassword} className="space-y-5">
            {[
              { key: 'currentPassword', label: 'Current Password', placeholder: '••••••••' },
              { key: 'newPassword', label: 'New Password', placeholder: 'Min. 6 characters' },
              { key: 'confirmPassword', label: 'Confirm New Password', placeholder: 'Repeat new password' },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="label flex items-center gap-2"><Lock className="w-4 h-4 text-primary-500" /> {label}</label>
                <input type="password" className="input" placeholder={placeholder}
                  value={passwordData[key]} onChange={e => setPasswordData({ ...passwordData, [key]: e.target.value })} required />
              </div>
            ))}
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Lock className="w-4 h-4" /> Update Password</>}
            </button>
          </form>
        </div>
      )}
    </motion.div>
  );
}
