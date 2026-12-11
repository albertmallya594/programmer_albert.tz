import { useState } from 'react';
import { Mail, Phone, MessageCircle, Instagram, Facebook, Twitter, Github, Send, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { error: submitError } = await supabase.from('messages').insert(formData);

      if (submitError) throw submitError;

      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err) {
      setError('Failed to send message. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'albertmallya594@gmail.com',
      link: 'mailto:albertmallya594@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+255 762 929 878',
      link: 'tel:+255762929878',
    },
    {
      icon: Phone,
      label: 'Phone (Alt)',
      value: '+255 695 311 866',
      link: 'tel:+255695311866',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Chat with us',
      link: 'https://wa.me/255762929878',
    },
  ];

  const socialLinks = [
    { icon: Instagram, label: 'Instagram', link: 'https://instagram.com/programmer_albert.tz' },
    { icon: Facebook, label: 'Facebook', link: 'https://facebook.com/programmer_albert.tz' },
    { icon: Twitter, label: 'Twitter', link: 'https://twitter.com/programmer_albert.tz' },
    { icon: Github, label: 'GitHub', link: 'https://github.com/programmer_albert' },
  ];

  return (
    <section id="contact" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1117] via-[#161B22] to-[#0D1117]"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className="text-lg text-[#C9D1D9]/80 max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can help bring your ideas to life
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-[#0D1117] border border-[#30363D] rounded-lg hover:border-[#00FF88] transition-all group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00FF88]/20 to-[#00C2FF]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <item.icon className="w-6 h-6 text-[#00FF88]" />
                    </div>
                    <div>
                      <div className="text-sm text-[#C9D1D9]/70">{item.label}</div>
                      <div className="text-white font-medium">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Follow Us</h3>

              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-[#0D1117] border border-[#30363D] flex items-center justify-center hover:border-[#00FF88] hover:bg-[#00FF88] hover:text-[#0D1117] transition-all group"
                    title={social.label}
                  >
                    <social.icon className="w-5 h-5 text-[#00FF88] group-hover:text-[#0D1117]" />
                  </a>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-[#30363D]">
                <p className="text-[#C9D1D9]/70 text-sm">
                  Social: <span className="text-[#00C2FF]">@programmer_albert.tz</span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>

            {success ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-[#00FF88] mx-auto mb-4" />
                <h4 className="text-xl font-bold text-white mb-2">Message Sent!</h4>
                <p className="text-[#C9D1D9]/70">We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#C9D1D9] mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#C9D1D9] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#C9D1D9] mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#C9D1D9] mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                {error && (
                  <div className="p-3 bg-[#FF4B4B]/10 border border-[#FF4B4B] rounded-lg text-[#FF4B4B] text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 bg-gradient-to-r from-[#00FF88] to-[#00C2FF] text-[#0D1117] rounded-lg font-semibold hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
