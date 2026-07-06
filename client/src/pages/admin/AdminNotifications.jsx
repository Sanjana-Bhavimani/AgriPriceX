import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Plus, Trash2, Loader2, Info, AlertTriangle, CheckCircle, Zap } from 'lucide-react';
import { notificationService } from '../../services/services';
import toast from 'react-hot-toast';

const typeOptions = [
  { value: 'info', label: 'Info', icon: Info, color: 'text-blue-500' },
  { value: 'success', label: 'Success', icon: CheckCircle, color: 'text-green-500' },
  { value: 'warning', label: 'Warning', icon: AlertTriangle, color: 'text-amber-500' },
  { value: 'alert', label: 'Alert', icon: Zap, color: 'text-red-500' },
];

export default function AdminNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ title: '', message: '', type: 'info', recipients: 'all' });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { fetchNotifications(); }, []);

  const fetchNotifications = async () => {
    try {
      const res = await notificationService.getAll();
      setNotifications(res.data.notifications);
    } catch { toast.error('Failed to load'); }
    finally { setLoading(false); }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!form.title || !form.message) { toast.error('Title and message required'); return; }
    setSending(true);
    try {
      await notificationService.create(form);
      toast.success('Notification sent to users!');
      setShowForm(false);
      setForm({ title: '', message: '', type: 'info', recipients: 'all' });
      fetchNotifications();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
    finally { setSending(false); }
  };

  const handleDelete = async (id) => {
    try {
      await notificationService.delete(id);
      toast.success('Deleted');
      setNotifications(prev => prev.filter(n => n._id !== id));
    } catch { toast.error('Error'); }
  };

  const typeIcons = { info: Info, warning: AlertTriangle, success: CheckCircle, alert: Zap };
  const typeColors = { info: 'text-blue-500 bg-blue-50', warning: 'text-amber-500 bg-amber-50', success: 'text-green-500 bg-green-50', alert: 'text-red-500 bg-red-50' };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title flex items-center gap-2"><Bell className="w-6 h-6 text-primary-500" /> Notifications</h1>
          <p className="page-subtitle">Send announcements to all users.</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus className="w-5 h-5" /> New Notification
        </button>
      </div>

      {/* Send Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Send Notification</h3>
            <form onSubmit={handleSend} className="space-y-4">
              <div>
                <label className="label">Title</label>
                <input className="input" placeholder="E.g., New feature available!" value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div>
                <label className="label">Message</label>
                <textarea className="input h-28 resize-none" placeholder="Write your message..."
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Type</label>
                  <select className="input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    {typeOptions.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Recipients</label>
                  <select className="input" value={form.recipients} onChange={e => setForm({ ...form, recipients: e.target.value })}>
                    <option value="all">All Users</option>
                    <option value="specific">Specific</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" disabled={sending} className="btn-primary flex-1">
                  {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Bell className="w-4 h-4" /> Send</>}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <div className="card">
        {loading ? <div className="flex justify-center py-12"><div className="loader" /></div> : (
          <div className="space-y-3">
            {notifications.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Bell className="w-12 h-12 mx-auto mb-3 opacity-40" />
                <p>No notifications sent yet.</p>
              </div>
            ) : notifications.map((n, i) => {
              const Icon = typeIcons[n.type] || Info;
              return (
                <motion.div key={n._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                  className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${typeColors[n.type]}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-sm text-gray-900 dark:text-white">{n.title}</h4>
                      <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-500 px-2 py-0.5 rounded-full capitalize">{n.recipients}</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{n.message}</p>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                      <span>{new Date(n.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      <span>·</span>
                      <span>{n.readBy?.length || 0} read</span>
                    </div>
                  </div>
                  <button onClick={() => handleDelete(n._id)}
                    className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex-shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
