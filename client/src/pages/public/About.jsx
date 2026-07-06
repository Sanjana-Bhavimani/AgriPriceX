import { motion } from 'framer-motion';
import { Leaf, Target, BarChart2, Users, Heart, Award } from 'lucide-react';

const team = [
  { name: 'Pratyush Singh', role: 'ML Engineer', avatar: 'P' },
  { name: 'Rahul Sharma', role: 'Backend Developer', avatar: 'R' },
  { name: 'Somya Verma', role: 'Frontend Developer', avatar: 'S' },
  { name: 'Abhay Kumar', role: 'Data Scientist', avatar: 'A' },
];

const values = [
  { icon: Target, title: 'Accuracy First', desc: 'We prioritize prediction accuracy using government-verified agricultural datasets.' },
  { icon: Heart, title: 'Farmer Focused', desc: 'Every feature is designed with farmer welfare and market transparency in mind.' },
  { icon: BarChart2, title: 'Data Driven', desc: 'Decisions backed by 20+ years of crop price history and ML models.' },
  { icon: Award, title: 'Quality Assured', desc: 'Rigorous testing ensures reliable, consistent, and accurate price forecasts.' },
];

export default function About() {
  return (
    <div className="dark:bg-gray-950 pt-12">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 rounded-full text-sm font-medium mb-6">
              <Leaf className="w-4 h-4" /> About AgriPrice
            </span>
            <h1 className="text-5xl font-extrabold mb-6">Built for India's Farmers</h1>
            <p className="text-xl text-primary-200 leading-relaxed">
              AgriPrice is an AI-powered agricultural price prediction platform developed to bring
              transparency and data-driven insights to Indian farming communities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="section-title">Our Mission</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-4 leading-relaxed text-lg">
                We believe every farmer deserves access to accurate crop price information. Our mission is to
                democratize agricultural market intelligence through machine learning, making it accessible
                to small and marginal farmers across India.
              </p>
              <p className="text-gray-500 dark:text-gray-400 mt-4 leading-relaxed">
                By analyzing historical MSP (Minimum Support Price) data and market trends using Decision Tree
                regression models, we provide reliable 12-month forecasts for 23 major Indian crops.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="grid grid-cols-2 gap-4">
              {[
                { value: '23+', label: 'Crops Supported', color: 'bg-primary-50 dark:bg-primary-900/20' },
                { value: '20yr', label: 'Historical Data', color: 'bg-amber-50 dark:bg-amber-900/20' },
                { value: '98%', label: 'ML Accuracy', color: 'bg-blue-50 dark:bg-blue-900/20' },
                { value: '28+', label: 'States Covered', color: 'bg-purple-50 dark:bg-purple-900/20' },
              ].map(s => (
                <div key={s.label} className={`${s.color} rounded-2xl p-6 text-center`}>
                  <p className="text-3xl font-extrabold text-gray-900 dark:text-white">{s.value}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="section-title text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card-hover text-center">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="section-title mb-12">Meet the Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card-hover text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center text-white text-2xl font-extrabold mx-auto mb-4 shadow-lg shadow-primary-500/25">
                  {member.avatar}
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">{member.name}</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
