import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  { cat: 'General', q: 'What is AgriPrice?', a: 'AgriPrice is an AI-powered crop price prediction platform that uses machine learning models (Decision Tree Regressor) trained on 20+ years of Indian agricultural MSP data to forecast commodity prices.' },
  { cat: 'General', q: 'Is AgriPrice free to use?', a: 'Yes! Basic price prediction is completely free. Register an account and start predicting crop prices instantly.' },
  { cat: 'Technical', q: 'How accurate are the predictions?', a: 'Our ML model achieves approximately 98% accuracy on historical data. The Decision Tree Regressor is trained on verified government agricultural datasets.' },
  { cat: 'Technical', q: 'Which ML model is used?', a: 'We use a sklearn Decision Tree Regressor with randomized max_depth (7-18) to prevent overfitting. The model is trained per crop on features: month, year, and monthly rainfall.' },
  { cat: 'Crops', q: 'Which crops are supported?', a: 'We currently support 23 major Indian crops: Arhar, Bajra, Barley, Copra, Cotton, Sesamum, Gram, Groundnut, Jowar, Maize, Masoor, Moong, Niger, Paddy, Ragi, Rape, Jute, Safflower, Soyabean, Sugarcane, Sunflower, Urad, and Wheat.' },
  { cat: 'Crops', q: 'What is the difference between Kharif and Rabi crops?', a: 'Kharif crops (Rice, Maize, Cotton) are sown during the monsoon (June-July) and harvested in autumn. Rabi crops (Wheat, Barley, Gram) are sown in winter (October-November) and harvested in spring.' },
  { cat: 'Account', q: 'How do I register?', a: 'Click "Get Started" in the top navigation, fill in your name, email, and password. Your account will be created instantly and you can start predicting.' },
  { cat: 'Account', q: 'Can I see my prediction history?', a: 'Yes! All predictions are saved to your account. Visit the "History" section in your dashboard to view, search, and filter all past predictions.' },
  { cat: 'Account', q: 'How do I contact support?', a: 'Use the Contact Us page to send us a message. Alternatively, email us at support@agriprice.com. We respond within 24 hours.' },
];

const categories = ['All', ...new Set(faqs.map(f => f.cat))];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);
  const [activeCat, setActiveCat] = useState('All');

  const filtered = activeCat === 'All' ? faqs : faqs.filter(f => f.cat === activeCat);

  return (
    <div className="dark:bg-gray-950 pt-12">
      <section className="py-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <HelpCircle className="w-12 h-12 mx-auto mb-4 text-primary-300" />
            <h1 className="text-5xl font-extrabold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-primary-200">Everything you need to know about AgriPrice.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map(cat => (
              <button key={cat} onClick={() => { setActiveCat(cat); setOpenIdx(null); }}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCat === cat ? 'bg-primary-600 text-white shadow-lg' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-primary-50 hover:text-primary-600'
                }`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filtered.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                className="card cursor-pointer" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
                <div className="flex justify-between items-center gap-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">{faq.q}</h3>
                  <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${openIdx === i ? 'rotate-180 text-primary-500' : ''}`} />
                </div>
                {openIdx === i && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                    className="overflow-hidden">
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">{faq.a}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
