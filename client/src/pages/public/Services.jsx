import { motion } from 'framer-motion';
import { TrendingUp, Shield, BarChart2, Leaf, Globe, Zap, Activity, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

const CROPS = [
  { name: 'Arhar (Tur)', season: 'Kharif', states: 'Maharashtra, Karnataka, MP', base: '₹6,420' },
  { name: 'Bajra', season: 'Kharif', states: 'Rajasthan, Maharashtra, Haryana', base: '₹1,995' },
  { name: 'Barley', season: 'Rabi', states: 'Rajasthan, UP, MP, Haryana', base: '₹1,628' },
  { name: 'Cotton', season: 'Kharif', states: 'Punjab, Maharashtra, Gujarat', base: '₹5,896' },
  { name: 'Gram', season: 'Rabi', states: 'MP, Maharashtra, Rajasthan, UP', base: '₹5,230' },
  { name: 'Groundnut', season: 'Kharif', states: 'AP, Gujarat, Tamil Nadu, Karnataka', base: '₹5,598' },
  { name: 'Jowar', season: 'Kharif', states: 'Maharashtra, Karnataka, AP, MP', base: '₹2,854' },
  { name: 'Maize', season: 'Kharif', states: 'Karnataka, AP, Tamil Nadu, Rajasthan', base: '₹1,932' },
  { name: 'Paddy / Rice', season: 'Kharif', states: 'WB, UP, AP, Punjab, TN', base: '₹1,926' },
  { name: 'Sugarcane', season: 'Annual', states: 'UP, Maharashtra, Tamil Nadu', base: '₹302' },
  { name: 'Wheat', season: 'Rabi', states: 'UP, Punjab, Haryana, Rajasthan, MP', base: '₹1,977' },
  { name: 'Soyabean', season: 'Kharif', states: 'MP, Maharashtra, Rajasthan', base: '₹4,168' },
];

const services = [
  { icon: TrendingUp, title: 'Price Prediction', desc: 'Instant AI-powered price forecasts using Decision Tree ML models.' },
  { icon: BarChart2, title: '12-Month Forecast', desc: 'Detailed monthly price trends for upcoming seasons.' },
  { icon: Bell, title: 'Price Alerts', desc: 'Admin notifications for market changes and new features.' },
  { icon: Shield, title: 'Data Security', desc: 'Your prediction history is stored securely in our database.' },
  { icon: Activity, title: 'Market Analytics', desc: 'Top winners, losers, and comparative crop performance.' },
  { icon: Globe, title: 'State-wise Analysis', desc: 'Location-aware pricing for all 28 Indian states.' },
];

export default function Services() {
  return (
    <div className="dark:bg-gray-950 pt-12">
      {/* Header */}
      <section className="py-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl font-extrabold mb-4">Our Services</h1>
            <p className="text-xl text-primary-200">Comprehensive crop price intelligence for farmers and traders.</p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="section-title text-center mb-12">What We Offer</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card-hover group">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Crop Table */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="section-title">Supported Crops</h2>
            <p className="section-subtitle mx-auto">23 major Indian crops with AI price predictions</p>
          </div>
          <div className="card overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="table-th">Crop</th>
                    <th className="table-th">Season</th>
                    <th className="table-th">Major States</th>
                    <th className="table-th">Base MSP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {CROPS.map((crop, i) => (
                    <motion.tr key={crop.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.03 }}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="table-td">
                        <div className="flex items-center gap-2">
                          <Leaf className="w-4 h-4 text-primary-500" />
                          <span className="font-semibold">{crop.name}</span>
                        </div>
                      </td>
                      <td className="table-td">
                        <span className={`badge capitalize ${crop.season === 'Kharif' ? 'badge-blue' : crop.season === 'Rabi' ? 'badge-yellow' : 'badge-green'}`}>
                          {crop.season}
                        </span>
                      </td>
                      <td className="table-td text-gray-500 text-xs">{crop.states}</td>
                      <td className="table-td font-bold text-primary-600 dark:text-primary-400">{crop.base}/qtl</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link to="/register" className="btn-primary text-base py-4 px-8">
              Get Started Free – Predict Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
