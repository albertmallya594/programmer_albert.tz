import { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import { supabase, Service } from '../lib/supabase';

interface OrderModalProps {
  service: Service;
  onClose: () => void;
}

export default function OrderModal({ service, onClose }: OrderModalProps) {
  const [formData, setFormData] = useState({
    client_name: '',
    client_email: '',
    client_phone: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { error: submitError } = await supabase.from('orders').insert({
        ...formData,
        service_id: service.id,
        status: 'pending',
      });

      if (submitError) throw submitError;

      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err) {
      setError('Failed to submit order. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-[#161B22] border border-[#30363D] rounded-xl max-w-md w-full p-6 slide-in">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">Order Service</h3>
            <p className="text-[#00FF88]">{service.title}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#30363D] transition-colors"
          >
            <X className="w-5 h-5 text-[#C9D1D9]" />
          </button>
        </div>

        {success ? (
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-[#00FF88] mx-auto mb-4" />
            <h4 className="text-xl font-bold text-white mb-2">Order Submitted!</h4>
            <p className="text-[#C9D1D9]/70">We'll contact you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#C9D1D9] mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                value={formData.client_name}
                onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                className="w-full px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#C9D1D9] mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={formData.client_email}
                onChange={(e) => setFormData({ ...formData, client_email: e.target.value })}
                className="w-full px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#C9D1D9] mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={formData.client_phone}
                onChange={(e) => setFormData({ ...formData, client_phone: e.target.value })}
                className="w-full px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
                placeholder="+255 XXX XXX XXX"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#C9D1D9] mb-2">
                Project Description
              </label>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors resize-none"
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
              className="w-full px-6 py-3 bg-gradient-to-r from-[#00FF88] to-[#00C2FF] text-[#0D1117] rounded-lg font-semibold hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Submit Order'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
