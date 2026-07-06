import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp, Leaf, MapPin, Calendar, Loader2, IndianRupee,
  Info, CheckCircle, AlertCircle, BarChart2, Wifi, WifiOff, RefreshCw
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine
} from 'recharts';
import { predictionService } from '../../services/services';
import toast from 'react-hot-toast';

const CROPS = [
  'arhar', 'bajra', 'barley', 'copra', 'cotton', 'sesamum', 'gram', 'groundnut',
  'jowar', 'maize', 'masoor', 'moong', 'niger', 'paddy', 'ragi', 'rape',
  'jute', 'safflower', 'soyabean', 'sugarcane', 'sunflower', 'urad', 'wheat'
];

const STATES = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

const SEASONS = ['kharif', 'rabi', 'annual'];

const SEASON_INFO = {
  kharif: { desc: 'Sown Jun-Jul, harvested Oct-Nov (Rice, Maize, Cotton)', color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' },
  rabi: { desc: 'Sown Oct-Nov, harvested Mar-Apr (Wheat, Barley, Gram)', color: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20' },
  annual: { desc: 'Year-round crops (Sugarcane, Banana, etc.)', color: 'text-green-600 bg-green-50 dark:bg-green-900/20' },
};

// Custom Recharts tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl p-3 text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">{label}</p>
      <p className="text-primary-600 font-bold">
        ₹{payload[0]?.value?.toLocaleString('en-IN')} / qtl
      </p>
      {payload[0]?.payload?.change !== undefined && (
        <p className={`text-xs mt-0.5 ${payload[0].payload.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
          {payload[0].payload.change >= 0 ? '▲' : '▼'} {Math.abs(payload[0].payload.change)}% vs now
        </p>
      )}
    </div>
  );
};

export default function PredictPrice() {
  const [form, setForm] = useState({ crop: '', state: '', season: '' });
  const [loading, setLoading] = useState(false);
  const [forecastLoading, setForecastLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [forecast, setForecast] = useState(null);

  const fetchForecast = async (crop) => {
    setForecastLoading(true);
    try {
      const res = await predictionService.getForecast(crop);
      setForecast(res.data);
    } catch (err) {
      toast.error('Could not load forecast chart');
    } finally {
      setForecastLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.crop || !form.state || !form.season) {
      toast.error('Please fill all fields');
      return;
    }
    setLoading(true);
    setResult(null);
    setForecast(null);
    try {
      const res = await predictionService.predict(form);
      setResult(res.data);
      toast.success('Prediction successful!');
      // Immediately fetch 6-month forecast
      fetchForecast(form.crop);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setResult(null); setForecast(null); setForm({ crop: '', state: '', season: '' }); };

  const maxForecastPrice = forecast?.forecast
    ? Math.max(...forecast.forecast.map(d => d.price))
    : 0;
  const minForecastPrice = forecast?.forecast
    ? Math.min(...forecast.forecast.map(d => d.price))
    : 0;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-primary-500" /> Predict Crop Price
        </h1>
        <p className="page-subtitle">Get AI-powered predictions + full 12-month trend chart.</p>
      </div>

      {/* Form Card */}
      <div className="card shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="label flex items-center gap-2"><Leaf className="w-4 h-4 text-primary-500" /> Select Crop *</label>
            <select id="crop-select" className="input" value={form.crop} onChange={e => setForm({ ...form, crop: e.target.value })}>
              <option value="">-- Choose a crop --</option>
              {CROPS.map(c => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="label flex items-center gap-2"><MapPin className="w-4 h-4 text-primary-500" /> State *</label>
              <select id="state-select" className="input" value={form.state} onChange={e => setForm({ ...form, state: e.target.value })}>
                <option value="">-- Select state --</option>
                {STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label flex items-center gap-2"><Calendar className="w-4 h-4 text-primary-500" /> Season *</label>
              <select id="season-select" className="input" value={form.season} onChange={e => setForm({ ...form, season: e.target.value })}>
                <option value="">-- Select season --</option>
                {SEASONS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
              </select>
              {form.season && (
                <p className={`text-xs mt-1.5 px-2 py-1 rounded-lg ${SEASON_INFO[form.season]?.color}`}>
                  ℹ️ {SEASON_INFO[form.season]?.desc}
                </p>
              )}
            </div>
          </div>

          <button id="predict-btn" type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5 text-base">
            {loading
              ? <><Loader2 className="w-5 h-5 animate-spin" /> Analysing with AI...</>
              : <><TrendingUp className="w-5 h-5" /> Get Price Prediction</>
            }
          </button>
        </form>
      </div>

      {/* Result + Chart */}
      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }} transition={{ type: 'spring', damping: 20 }}
            className="space-y-6">

            {/* Price Result Card */}
            <div className="card shadow-xl border-2 border-primary-200 dark:border-primary-800">
              {/* Flask status banner */}
              <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium mb-5 ${
                result.flaskStatus === 'online'
                  ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800'
                  : 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
              }`}>
                {result.flaskStatus === 'online'
                  ? <><Wifi className="w-4 h-4" /> 🤖 ML Model Active — Price from Decision Tree Regressor</>
                  : <><WifiOff className="w-4 h-4" /> ⚠️ Flask Offline — Using base MSP price (start Flask for live ML prediction)</>
                }
              </div>

              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary-500" /> Prediction Result
                </h3>
              </div>

              {/* Main price */}
              <div className="bg-gradient-to-br from-primary-500 to-green-400 rounded-2xl p-8 text-center text-white mb-5">
                <p className="text-green-100 text-sm font-medium mb-2">Predicted Market Price</p>
                <div className="flex items-center justify-center gap-1 price-counter">
                  <IndianRupee className="w-10 h-10 font-bold" />
                  <span className="text-6xl font-extrabold">
                    {result.prediction?.predictedPrice?.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-green-100 mt-2">per quintal (approx.)</p>
              </div>

              {/* Details */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { label: 'Crop', value: result.prediction?.crop?.toUpperCase() },
                  { label: 'State', value: result.prediction?.state },
                  { label: 'Season', value: result.prediction?.season?.toUpperCase() },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{label}</p>
                    <p className="font-bold text-gray-900 dark:text-white text-sm">{value}</p>
                  </div>
                ))}
              </div>

              {result.prediction?.priceRange?.min && (
                <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-center text-sm text-primary-700 dark:text-primary-400">
                  Price Range: <strong>₹{result.prediction.priceRange.min?.toLocaleString('en-IN')}</strong>
                  {' – '}
                  <strong>₹{result.prediction.priceRange.max?.toLocaleString('en-IN')}</strong> / quintal
                </div>
              )}

              <p className="text-xs text-gray-400 text-center mt-4 flex items-center justify-center gap-1">
                <Info className="w-3 h-3" /> Saved to your prediction history.
              </p>
            </div>

            {/* 6-Month Forecast Chart */}
            <div className="card shadow-xl">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-primary-500" />
                  12-Month Price Forecast
                  <span className="text-xs font-normal text-gray-500 capitalize">({result.prediction?.crop})</span>
                </h3>
                <div className="flex items-center gap-2">
                  {forecast && (
                    <span className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border ${
                      forecast.flaskStatus === 'online'
                        ? 'text-green-600 bg-green-50 border-green-200'
                        : 'text-amber-600 bg-amber-50 border-amber-200'
                    }`}>
                      {forecast.flaskStatus === 'online'
                        ? <><Wifi className="w-3 h-3" /> ML Forecast</>
                        : <><WifiOff className="w-3 h-3" /> Estimated</>
                      }
                    </span>
                  )}
                  <button onClick={() => fetchForecast(form.crop)} disabled={forecastLoading}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-colors">
                    <RefreshCw className={`w-4 h-4 ${forecastLoading ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {forecastLoading ? (
                <div className="h-56 flex items-center justify-center">
                  <div className="loader" />
                </div>
              ) : forecast?.forecast?.length > 0 ? (
                <>
                  {/* Min / Max badges */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs px-2.5 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg border border-green-200 dark:border-green-800 font-medium">
                      Peak: ₹{maxForecastPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs px-2.5 py-1 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg border border-red-200 dark:border-red-800 font-medium">
                      Low: ₹{minForecastPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-gray-400 ml-auto">
                      {forecast.flaskStatus === 'online'
                        ? 'Powered by Decision Tree ML model'
                        : 'Estimated (run Flask for live ML predictions)'}
                    </span>
                  </div>

                  <ResponsiveContainer width="100%" height={240}>
                    <AreaChart data={forecast.forecast} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <defs>
                        <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#16a34a" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                      <YAxis
                        tick={{ fontSize: 11 }}
                        tickFormatter={v => `₹${(v / 1000).toFixed(1)}k`}
                        domain={['auto', 'auto']}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <ReferenceLine
                        y={result.prediction?.predictedPrice}
                        stroke="#f59e0b"
                        strokeDasharray="4 4"
                        label={{ value: 'Current', position: 'right', fontSize: 10, fill: '#f59e0b' }}
                      />
                      <Area
                        type="monotone"
                        dataKey="price"
                        stroke="#16a34a"
                        strokeWidth={2.5}
                        fill="url(#forecastGradient)"
                        dot={{ r: 4, fill: '#16a34a', strokeWidth: 0 }}
                        activeDot={{ r: 6, fill: '#16a34a' }}
                        name="Price"
                      />
                    </AreaChart>
                  </ResponsiveContainer>

                  {/* Monthly breakdown table */}
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-100 dark:border-gray-800">
                          <th className="table-th">Month</th>
                          <th className="table-th text-right">Price (₹/qtl)</th>
                          <th className="table-th text-right">Change vs Now</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                        {forecast.forecast.map((m, i) => (
                          <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                            <td className="table-td font-medium">{m.label}</td>
                            <td className="table-td text-right font-bold text-primary-600 dark:text-primary-400">
                              ₹{m.price?.toLocaleString('en-IN')}
                            </td>
                            <td className={`table-td text-right font-semibold ${
                              m.change >= 0 ? 'text-green-600' : 'text-red-500'
                            }`}>
                              {m.change >= 0 ? '▲' : '▼'} {Math.abs(m.change)}%
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <div className="h-40 flex items-center justify-center text-gray-400 text-sm">
                  No forecast data available
                </div>
              )}
            </div>

            <button onClick={reset} className="btn-secondary w-full justify-center">
              ← New Prediction
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
