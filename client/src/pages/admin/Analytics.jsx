import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, TrendingUp } from 'lucide-react';
import { predictionService, userService } from '../../services/services';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

const COLORS = ['#16a34a', '#22c55e', '#4ade80', '#86efac', '#bbf7d0', '#059669', '#047857', '#065f46', '#0d9488', '#0891b2'];

export default function Analytics() {
  const [predStats, setPredStats] = useState(null);
  const [userStats, setUserStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([predictionService.getStats(), userService.getStats()])
      .then(([p, u]) => { setPredStats(p.data.stats); setUserStats(u.data.stats); })
      .finally(() => setLoading(false));
  }, []);

  const cropData = predStats?.cropBreakdown?.map(c => ({ name: c._id.toUpperCase(), count: c.count, avgPrice: Math.round(c.avgPrice || 0) })) || [];
  const monthlyData = userStats?.monthlyUsers?.map(m => ({ name: `${m._id.month}/${String(m._id.year).slice(2)}`, users: m.count })) || [];

  if (loading) return <div className="flex justify-center py-20"><div className="loader" /></div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="page-header">
        <h1 className="page-title flex items-center gap-2"><BarChart2 className="w-6 h-6 text-primary-500" /> Analytics</h1>
        <p className="page-subtitle">Platform usage statistics and crop demand insights.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Crop Predictions Bar Chart */}
        <div className="card">
          <h3 className="font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-500" /> Top Predicted Crops
          </h3>
          {cropData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={cropData} margin={{ top: 5, right: 10, left: -20, bottom: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} angle={-30} textAnchor="end" />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => [v, 'Predictions']} />
                <Bar dataKey="count" fill="#16a34a" radius={[6, 6, 0, 0]} name="Predictions">
                  {cropData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="h-60 flex items-center justify-center text-gray-400">No data</div>}
        </div>

        {/* Crop Distribution Pie */}
        <div className="card">
          <h3 className="font-bold text-gray-900 dark:text-white mb-6">Crop Distribution</h3>
          {cropData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={cropData} dataKey="count" nameKey="name" cx="50%" cy="45%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                  {cropData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : <div className="h-60 flex items-center justify-center text-gray-400">No data</div>}
        </div>

        {/* Monthly User Growth */}
        <div className="card md:col-span-2">
          <h3 className="font-bold text-gray-900 dark:text-white mb-6">Monthly User Registrations</h3>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyData} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="users" fill="#22c55e" radius={[6, 6, 0, 0]} name="New Users" />
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="h-40 flex items-center justify-center text-gray-400">No data</div>}
        </div>
      </div>
    </motion.div>
  );
}
