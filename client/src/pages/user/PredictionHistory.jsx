import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { History, Search, IndianRupee, Leaf, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { predictionService } from '../../services/services';
import toast from 'react-hot-toast';

export default function PredictionHistory() {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    fetchHistory();
  }, [page]);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const res = await predictionService.getHistory(page, 10);
      setPredictions(res.data.predictions);
      setPagination(res.data.pagination);
    } catch {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  const filtered = predictions.filter(p =>
    p.crop.toLowerCase().includes(search.toLowerCase()) ||
    p.state.toLowerCase().includes(search.toLowerCase())
  );

  const seasonColors = {
    kharif: 'badge-blue', rabi: 'badge-yellow', annual: 'badge-green'
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="page-header">
        <h1 className="page-title flex items-center gap-2">
          <History className="w-6 h-6 text-primary-500" /> Prediction History
        </h1>
        <p className="page-subtitle">All your past crop price predictions.</p>
      </div>

      <div className="card">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input className="input pl-10" placeholder="Search by crop or state..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="loader" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <History className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="font-medium">No predictions yet</p>
            <p className="text-sm mt-1">Make your first prediction to see results here.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <th className="table-th">Crop</th>
                    <th className="table-th">State</th>
                    <th className="table-th">Season</th>
                    <th className="table-th">Predicted Price</th>
                    <th className="table-th">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {filtered.map((p, i) => (
                    <motion.tr key={p._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="table-td">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                            <Leaf className="w-3.5 h-3.5 text-primary-600" />
                          </div>
                          <span className="font-medium capitalize">{p.crop}</span>
                        </div>
                      </td>
                      <td className="table-td text-gray-600 dark:text-gray-400">{p.state}</td>
                      <td className="table-td">
                        <span className={`badge ${seasonColors[p.season] || 'badge-green'} capitalize`}>{p.season}</span>
                      </td>
                      <td className="table-td">
                        <span className="flex items-center gap-1 font-bold text-primary-600 dark:text-primary-400">
                          <IndianRupee className="w-3.5 h-3.5" />
                          {p.predictedPrice?.toLocaleString('en-IN')}
                          <span className="text-xs text-gray-400 font-normal">/qtl</span>
                        </span>
                      </td>
                      <td className="table-td text-gray-500 text-sm">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(p.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
                <p className="text-sm text-gray-500">Showing {((page - 1) * 10) + 1}–{Math.min(page * 10, pagination.total)} of {pagination.total}</p>
                <div className="flex gap-2">
                  <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                    className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 rounded-lg bg-primary-600 text-white text-sm font-medium">{page}</span>
                  <button onClick={() => setPage(p => Math.min(pagination.pages, p + 1))} disabled={page === pagination.pages}
                    className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}
