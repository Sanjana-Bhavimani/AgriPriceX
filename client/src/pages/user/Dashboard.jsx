import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, History, Bell, User, ArrowRight, Leaf, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const quickLinks = [
  { to: '/dashboard/predict', icon: TrendingUp, label: 'New Prediction', desc: 'Get instant crop price forecast', color: 'from-emerald-500 to-green-600' },
  { to: '/dashboard/history', icon: History, label: 'View History', desc: 'See all past predictions', color: 'from-blue-500 to-cyan-600' },
  { to: '/dashboard/notifications', icon: Bell, label: 'Notifications', desc: 'View admin updates', color: 'from-purple-500 to-indigo-600' },
  { to: '/dashboard/profile', icon: User, label: 'My Profile', desc: 'Manage your account', color: 'from-amber-500 to-orange-600' },
];

const tips = [
  'Kharif crops (rice, maize) are sown in June–July during monsoon.',
  'Rabi crops (wheat, barley) are sown in October–November post-monsoon.',
  'Prices typically peak in post-harvest months due to supply glut.',
  'Check MSP announcements before selling to get best returns.',
];

export default function UserDashboard() {
  const { user } = useAuth();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      {/* Welcome banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-primary-600 to-green-500 rounded-3xl p-8 text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <p className="text-green-200 text-sm font-medium mb-1">{greeting} 👋</p>
          <h2 className="text-3xl font-extrabold mb-2">{user?.name}</h2>
          <p className="text-green-100 mb-6">Ready to get crop price predictions? Start below.</p>
          <Link to="/dashboard/predict"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-700 font-bold rounded-2xl hover:bg-green-50 transition-all hover:scale-105 shadow-xl text-sm">
            <TrendingUp className="w-4 h-4" /> Predict Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="absolute bottom-0 right-8 opacity-20">
          <Leaf className="w-32 h-32" />
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Access</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map(({ to, icon: Icon, label, desc, color }) => (
            <Link key={to} to={to}>
              <motion.div whileHover={{ scale: 1.02, y: -2 }}
                className="card-hover group cursor-pointer">
                <div className={`w-12 h-12 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">{label}</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{desc}</p>
                <div className="flex items-center gap-1 mt-3 text-primary-600 text-xs font-semibold">
                  Open <ChevronRight className="w-3 h-3" />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      {/* Info row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Agri Tips */}
        <div className="card">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Leaf className="w-5 h-5 text-primary-500" /> Agri Tips
          </h3>
          <ul className="space-y-3">
            {tips.map((tip, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Supported Crops */}
        <div className="card">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-500" /> Supported Crops
          </h3>
          <div className="flex flex-wrap gap-2">
            {['Arhar', 'Bajra', 'Barley', 'Copra', 'Cotton', 'Sesamum', 'Gram', 'Groundnut',
              'Jowar', 'Maize', 'Masoor', 'Moong', 'Niger', 'Paddy', 'Ragi', 'Rape',
              'Jute', 'Safflower', 'Soyabean', 'Sugarcane', 'Sunflower', 'Urad', 'Wheat'].map(c => (
              <span key={c} className="px-2.5 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 text-xs font-medium rounded-lg border border-primary-100 dark:border-primary-800">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
