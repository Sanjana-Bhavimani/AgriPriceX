import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, MessageSquare, Bell, Activity, UserCheck, UserX, Clock } from 'lucide-react';
import { userService, predictionService, contactService } from '../../services/services';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const StatCard = ({ icon: Icon, label, value, sub, color, bg }) => (
  <motion.div whileHover={{ y: -2 }} className="card">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 ${bg} ${color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{value ?? '—'}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        {sub && <p className="text-xs text-primary-500 font-medium mt-0.5">{sub}</p>}
      </div>
    </div>
  </motion.div>
);

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [predStats, setPredStats] = useState(null);
  const [contactCount, setContactCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      userService.getStats(),
      predictionService.getStats(),
      contactService.getAll({ limit: 1 }),
    ]).then(([u, p, c]) => {
      setStats(u.data.stats);
      setPredStats(p.data.stats);
      setContactCount(c.data.newCount || 0);
    }).finally(() => setLoading(false));
  }, []);

  const chartData = stats?.monthlyUsers?.map(m => ({
    name: `${m._id.month}/${m._id.year.toString().slice(2)}`,
    users: m.count
  })) || [];

  if (loading) return <div className="flex justify-center py-20"><div className="loader" /></div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Platform overview and live statistics.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard icon={Users} label="Total Users" value={stats?.totalUsers} sub={`+${stats?.newThisWeek} this week`} color="text-blue-600" bg="bg-blue-50 dark:bg-blue-900/20" />
        <StatCard icon={UserCheck} label="Active Users" value={stats?.activeUsers} color="text-emerald-600" bg="bg-emerald-50 dark:bg-emerald-900/20" />
        <StatCard icon={TrendingUp} label="Total Predictions" value={stats?.totalPredictions} sub={`+${stats?.predictionsThisWeek} this week`} color="text-purple-600" bg="bg-purple-50 dark:bg-purple-900/20" />
        <StatCard icon={MessageSquare} label="New Messages" value={contactCount} color="text-rose-600" bg="bg-rose-50 dark:bg-rose-900/20" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* User Growth Chart */}
        <div className="lg:col-span-2 card">
          <h3 className="font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary-500" /> User Growth
          </h3>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area type="monotone" dataKey="users" stroke="#16a34a" strokeWidth={2} fill="url(#colorUsers)" name="Users" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-52 flex items-center justify-center text-gray-400">No data yet</div>
          )}
        </div>

        {/* Top Crops */}
        <div className="card">
          <h3 className="font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-500" /> Top Predicted Crops
          </h3>
          {predStats?.cropBreakdown?.length ? (
            <div className="space-y-3">
              {predStats.cropBreakdown.map((c, i) => (
                <div key={c._id} className="flex items-center gap-3">
                  <span className="text-sm font-bold text-gray-400 w-5">#{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-semibold capitalize text-gray-900 dark:text-white">{c._id}</span>
                      <span className="text-xs text-gray-500">{c.count} times</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary-500 to-green-400 rounded-full"
                        style={{ width: `${Math.min(100, (c.count / (predStats.cropBreakdown[0]?.count || 1)) * 100)}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : <p className="text-gray-400 text-sm text-center py-8">No predictions yet</p>}
        </div>
      </div>
    </motion.div>
  );
}
