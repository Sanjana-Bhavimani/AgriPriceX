import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Search, Eye, Trash2, ChevronLeft, ChevronRight, Mail, Phone, Clock } from 'lucide-react';
import { contactService } from '../../services/services';
import toast from 'react-hot-toast';

const statusConfig = {
  new: { label: 'New', class: 'badge-red' },
  read: { label: 'Read', class: 'badge-yellow' },
  replied: { label: 'Replied', class: 'badge-green' },
};

export default function ContactMessages() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [viewMsg, setViewMsg] = useState(null);

  useEffect(() => { fetchContacts(); }, [page, statusFilter]);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const res = await contactService.getAll({ page, limit: 15, status: statusFilter, search });
      setContacts(res.data.contacts);
      setPagination(res.data.pagination);
    } catch { toast.error('Failed to load'); }
    finally { setLoading(false); }
  };

  const updateStatus = async (id, status) => {
    try {
      await contactService.updateStatus(id, status);
      setContacts(prev => prev.map(c => c._id === id ? { ...c, status } : c));
      if (viewMsg?._id === id) setViewMsg(prev => ({ ...prev, status }));
      toast.success(`Marked as ${status}`);
    } catch { toast.error('Error'); }
  };

  const deleteContact = async (id) => {
    try {
      await contactService.delete(id);
      toast.success('Deleted');
      setViewMsg(null);
      fetchContacts();
    } catch { toast.error('Error'); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="page-header">
        <h1 className="page-title flex items-center gap-2"><MessageSquare className="w-6 h-6 text-primary-500" /> Contact Messages</h1>
        <p className="page-subtitle">Review and respond to user enquiries.</p>
      </div>

      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input className="input pl-10" placeholder="Search messages..."
              value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <select className="input sm:w-40" value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
            <option value="">All Status</option>
            <option value="new">New</option>
            <option value="read">Read</option>
            <option value="replied">Replied</option>
          </select>
        </div>

        {loading ? <div className="flex justify-center py-12"><div className="loader" /></div> : (
          <>
            <div className="space-y-3">
              {contacts.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-40" /><p>No messages found.</p>
                </div>
              ) : contacts.map((c, i) => (
                <motion.div key={c._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer"
                  onClick={() => { setViewMsg(c); updateStatus(c._id, c.status === 'new' ? 'read' : c.status); }}>
                  <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center text-primary-600 font-bold flex-shrink-0">
                    {c.name?.[0]?.toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`font-semibold text-sm ${c.status === 'new' ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>{c.name}</h4>
                      <span className={`badge ${statusConfig[c.status]?.class} ml-auto`}>{statusConfig[c.status]?.label}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{c.subject}</p>
                    <p className="text-xs text-gray-400 truncate">{c.message}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{c.email}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(c.createdAt).toLocaleDateString('en-IN')}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {pagination.pages > 1 && (
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
                <p className="text-sm text-gray-500">Page {page} of {pagination.pages}</p>
                <div className="flex gap-2">
                  <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                    className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-40">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button onClick={() => setPage(p => Math.min(pagination.pages, p + 1))} disabled={page === pagination.pages}
                    className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-40">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* View Message Modal */}
      {viewMsg && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Message Details</h3>
              <button onClick={() => setViewMsg(null)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500">✕</button>
            </div>
            <div className="space-y-3 mb-5">
              {[
                { icon: MessageSquare, label: 'From', value: viewMsg.name },
                { icon: Mail, label: 'Email', value: viewMsg.email },
                { icon: Phone, label: 'Phone', value: viewMsg.phone || 'N/A' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 text-sm">
                  <Icon className="w-4 h-4 text-primary-500 flex-shrink-0" />
                  <span className="text-gray-500 w-14 flex-shrink-0">{label}:</span>
                  <span className="text-gray-900 dark:text-white font-medium">{value}</span>
                </div>
              ))}
              <div className="pt-3 border-t border-gray-100 dark:border-gray-800">
                <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">{viewMsg.subject}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{viewMsg.message}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => deleteContact(viewMsg._id)} className="btn-danger flex-1">Delete</button>
              <button onClick={() => updateStatus(viewMsg._id, 'replied')} disabled={viewMsg.status === 'replied'}
                className="btn-primary flex-1 disabled:opacity-60">Mark Replied</button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
