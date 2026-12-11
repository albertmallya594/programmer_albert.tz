import { useState, useEffect } from 'react';
import { Palette, Code2, Network, TrendingUp, Laptop, ChevronRight } from 'lucide-react';
import { supabase, Service } from '../lib/supabase';
import OrderModal from './OrderModal';

interface ServicesSectionProps {
  onNavigate: (section: string) => void;
}

const iconMap: Record<string, any> = {
  Palette,
  Code2,
  Network,
  TrendingUp,
  Laptop,
};

export default function ServicesSection({ onNavigate }: ServicesSectionProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showOrderModal, setShowOrderModal] = useState(false);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    const { data } = await supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('order_index');

    if (data) setServices(data);
  };

  const handleOrderClick = (service: Service) => {
    setSelectedService(service);
    setShowOrderModal(true);
  };

  return (
    <section id="services" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1117] via-[#161B22] to-[#0D1117]"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Our Services</span>
          </h2>
          <p className="text-lg text-[#C9D1D9]/80 max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Code2;

            return (
              <div
                key={service.id}
                className="card-hover bg-[#161B22] border border-[#30363D] rounded-xl p-6 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#00FF88]/20 to-[#00C2FF]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-[#00FF88]" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#00FF88]/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-[#00FF88]" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00FF88] transition-colors">
                  {service.title}
                </h3>

                <p className="text-[#C9D1D9]/70 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <button
                  onClick={() => handleOrderClick(service)}
                  className="w-full px-4 py-2 bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] rounded-lg hover:bg-[#00FF88] hover:text-[#0D1117] transition-all font-medium"
                >
                  Order Now
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-8 glow-border">
            <h3 className="text-2xl font-bold text-white mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-[#C9D1D9]/70 mb-6 max-w-2xl mx-auto">
              We specialize in creating tailored solutions that fit your unique requirements.
              Let's discuss your project!
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-3 bg-gradient-to-r from-[#00FF88] to-[#00C2FF] text-[#0D1117] rounded-lg font-semibold hover:scale-105 transition-all"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>

      {showOrderModal && selectedService && (
        <OrderModal
          service={selectedService}
          onClose={() => {
            setShowOrderModal(false);
            setSelectedService(null);
          }}
        />
      )}
    </section>
  );
}
