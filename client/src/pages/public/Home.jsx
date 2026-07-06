import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  TrendingUp, Shield, Zap, BarChart2, Leaf, Star, ArrowRight, CheckCircle,
  Users, Activity, Globe, ChevronDown
} from 'lucide-react';

const CROPS = ['Wheat', 'Paddy', 'Maize', 'Cotton', 'Gram', 'Arhar', 'Groundnut', 'Sugarcane'];

const features = [
  { icon: TrendingUp, title: 'AI Price Prediction', desc: 'ML-powered forecasts using 20+ years of agricultural market data.', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  { icon: BarChart2, title: '12-Month Forecast', desc: 'Visualize detailed price trends with interactive charts and insights.', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  { icon: Shield, title: 'Trusted Data', desc: 'Government-backed agricultural price databases for 23+ crop varieties.', color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
  { icon: Zap, title: 'Instant Results', desc: 'Get real-time price predictions in seconds, anytime, anywhere.', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  { icon: Globe, title: 'All India Coverage', desc: 'State-wise predictions for all major agricultural zones in India.', color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/20' },
  { icon: Activity, title: 'Market Analytics', desc: 'Compare winner and loser crops with percentage change tracking.', color: 'text-cyan-500', bg: 'bg-cyan-50 dark:bg-cyan-900/20' },
];

const steps = [
  { step: '01', title: 'Select Crop', desc: 'Choose from 23 major Indian crops including wheat, paddy, maize, and more.', icon: Leaf },
  { step: '02', title: 'Enter Details', desc: 'Provide your state and season (Kharif/Rabi) for accurate location-based prediction.', icon: Globe },
  { step: '03', title: 'Get Prediction', desc: 'Our ML model analyses historical data and delivers real-time price forecasts.', icon: TrendingUp },
];

const stats = [
  { value: '23+', label: 'Crop Varieties' },
  { value: '28+', label: 'States Covered' },
  { value: '20K+', label: 'Predictions Made' },
  { value: '98%', label: 'Accuracy Rate' },
];

const faqs = [
  { q: 'How accurate are the predictions?', a: 'Our ML model achieves ~98% accuracy using a Decision Tree Regressor trained on 20+ years of crop MSP data.' },
  { q: 'Which crops are supported?', a: '23 major Indian crops including Wheat, Paddy, Maize, Cotton, Gram, Sugarcane, and more.' },
  { q: 'Is it free to use?', a: 'Yes, registration is free. Get instant access to crop price predictions for all supported crops.' },
  { q: 'How often is data updated?', a: 'The ML model uses the latest government MSP (Minimum Support Price) data updated seasonally.' },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="dark:bg-gray-950">
      {/* Hero Section */}
      <section className="hero-gradient min-h-screen flex items-center relative overflow-hidden">
        {/* Animated background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/3 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur text-white text-sm font-medium mb-6 border border-white/20">
                <Zap className="w-4 h-4 text-yellow-300" />
                AI-Powered Agriculture Platform
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
                Predict Crop<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-green-300">
                  Prices with AI
                </span>
              </h1>
              <p className="text-lg md:text-xl text-green-100 leading-relaxed mb-8 max-w-xl">
                Get accurate, machine learning–powered price forecasts for 23+ Indian crops.
                Empower farmers and traders with data-driven market insights.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-2xl hover:bg-green-50 transition-all duration-200 hover:scale-105 shadow-xl shadow-black/20 text-base">
                  Start Predicting Free <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/about"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/40 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-200 backdrop-blur text-base">
                  Learn More
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-8">
                {['Free forever', 'No credit card', '23+ crops'].map(item => (
                  <div key={item} className="flex items-center gap-1.5 text-green-200 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-300" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero Card */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block">
              <div className="relative">
                {/* Main card */}
                <div className="glass rounded-3xl p-8 shadow-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Price Prediction</p>
                      <p className="text-green-300 text-sm">Real-time ML result</p>
                    </div>
                    <span className="ml-auto text-xs bg-green-400/20 text-green-300 px-3 py-1 rounded-full font-medium border border-green-400/20">Live</span>
                  </div>
                  <div className="space-y-3 mb-6">
                    {[
                      { label: 'Crop', value: 'Wheat' },
                      { label: 'State', value: 'Punjab' },
                      { label: 'Season', value: 'Rabi' },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex justify-between items-center py-2 border-b border-white/10">
                        <span className="text-green-200 text-sm">{label}</span>
                        <span className="text-white font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 text-center">
                    <p className="text-green-300 text-sm mb-1">Predicted Price</p>
                    <p className="text-4xl font-extrabold text-white mb-1">₹1,977</p>
                    <p className="text-green-200 text-sm">per quintal</p>
                    <p className="text-green-400 text-xs mt-2 flex items-center justify-center gap-1">
                      <TrendingUp className="w-3 h-3" /> +2.3% from last month
                    </p>
                  </div>
                </div>

                {/* Floating stat cards */}
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-8 -right-8 glass rounded-2xl px-5 py-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                    <span className="text-white font-bold">98% Accurate</span>
                  </div>
                </motion.div>
                <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -bottom-6 -left-6 glass rounded-2xl px-5 py-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-300" />
                    <span className="text-white font-bold">20K+ Users</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Stats Row */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center glass rounded-2xl p-5">
                <p className="text-3xl font-extrabold text-white">{value}</p>
                <p className="text-green-300 text-sm mt-1">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60">
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* Supported Crops Ticker */}
      <section className="bg-primary-900 dark:bg-primary-950 py-4 overflow-hidden">
        <div className="flex items-center gap-8 animate-marquee whitespace-nowrap" style={{ animation: 'marquee 20s linear infinite' }}>
          {[...CROPS, ...CROPS, ...CROPS].map((crop, i) => (
            <span key={i} className="flex items-center gap-2 text-primary-200 font-medium text-sm">
              <Leaf className="w-4 h-4 text-primary-400" /> {crop}
            </span>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
      </section>

      {/* Features */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Features</span>
            <h2 className="section-title mt-2">Everything You Need</h2>
            <p className="section-subtitle mx-auto">
              Comprehensive tools for crop price analysis, market trends, and intelligent forecasting.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="card-hover group">
                <div className={`w-12 h-12 ${f.bg} ${f.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-br from-primary-50 to-green-50 dark:from-gray-900 dark:to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">How It Works</span>
            <h2 className="section-title mt-2">Three Simple Steps</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary-200 to-primary-400 dark:from-primary-800 dark:to-primary-600 -translate-y-1/2" />
            {steps.map((s, i) => (
              <motion.div key={s.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="relative text-center card-hover">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/25">
                  <s.icon className="w-8 h-8 text-white" />
                </div>
                <span className="absolute top-4 right-4 text-5xl font-black text-primary-100 dark:text-primary-900">{s.step}</span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{s.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-12">
            <h2 className="section-title">Frequently Asked Questions</h2>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="card cursor-pointer" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{faq.q}</h3>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </div>
                {openFaq === i && (
                  <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                    className="text-gray-500 dark:text-gray-400 text-sm mt-3 leading-relaxed">
                    {faq.a}
                  </motion.p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-primary-600 to-green-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
              Ready to Predict Smarter?
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Join thousands of farmers and traders using AI insights for better decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-2xl hover:bg-green-50 transition-all hover:scale-105 shadow-xl text-base">
                Get Started Free <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/50 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all text-base">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
