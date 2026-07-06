import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle } from 'lucide-react';
import { contactService } from '../../services/services';
import toast from 'react-hot-toast';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await contactService.submit(form);
      setSent(true);
      toast.success('Message sent! We\'ll get back to you soon.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message');
    } finally { setSending(false); }
  };

  return (
    <div className="dark:bg-gray-950 pt-12">
      {/* Header */}
      <section className="py-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl font-extrabold mb-4">Contact Us</h1>
            <p className="text-xl text-primary-200">Have a question or need help? We'd love to hear from you.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-5 gap-12">
            {/* Info */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Get in Touch</h2>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                  Whether you have a technical question, partnership inquiry, or just want to say hello —
                  we're here for you. Expect a reply within 24 hours.
                </p>
              </div>
              {[
                { icon: Mail, label: 'Email', value: 'support@agriprice.com' },
                { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
                { icon: MapPin, label: 'Address', value: 'Bengaluru, Karnataka 560001, India' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="md:col-span-3">
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  className="card text-center py-16">
                  <CheckCircle className="w-16 h-16 text-primary-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-6">Thank you. We'll respond within 24 hours.</p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                    className="btn-primary">Send Another</button>
                </motion.div>
              ) : (
                <div className="card shadow-lg">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="label">Full Name *</label>
                        <input className="input" placeholder="Your name" value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })} required />
                      </div>
                      <div>
                        <label className="label">Email *</label>
                        <input type="email" className="input" placeholder="you@example.com"
                          value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="label">Phone</label>
                        <input className="input" placeholder="+91 98765..."
                          value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                      </div>
                      <div>
                        <label className="label">Subject *</label>
                        <input className="input" placeholder="How can we help?"
                          value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required />
                      </div>
                    </div>
                    <div>
                      <label className="label">Message *</label>
                      <textarea className="input h-36 resize-none" placeholder="Write your message here..."
                        value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
                    </div>
                    <button id="contact-send-btn" type="submit" disabled={sending} className="btn-primary w-full justify-center py-3.5">
                      {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-5 h-5" /> Send Message</>}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
