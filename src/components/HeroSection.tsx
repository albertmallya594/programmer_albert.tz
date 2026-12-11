import { Code2, Sparkles, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HeroSectionProps {
  onNavigate: (section: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const [text, setText] = useState('');
  const fullText = 'We Design, Code, and Innovate in 3D.';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <div className="absolute inset-0 animated-bg"></div>

      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#00FF88]/10 rounded-full blur-3xl float-animation"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#00C2FF]/10 rounded-full blur-3xl float-animation" style={{ animationDelay: '-3s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-8 fade-in">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00FF88] to-[#00C2FF] rounded-full blur-2xl opacity-50"></div>
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#00FF88] to-[#00C2FF] flex items-center justify-center pulse-glow">
              <Code2 className="w-12 h-12 text-[#0D1117]" />
            </div>
          </div>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 slide-in">
          <span className="gradient-text">Programmer Albert</span>
        </h1>

        <div className="text-xl sm:text-2xl lg:text-3xl text-[#C9D1D9] mb-8 h-12 flex items-center justify-center slide-in" style={{ animationDelay: '0.2s' }}>
          <span className="typing-cursor">{text}</span>
        </div>

        <p className="text-lg text-[#C9D1D9]/80 max-w-2xl mx-auto mb-12 slide-in" style={{ animationDelay: '0.4s' }}>
          Professional web design, software development, IT solutions, and digital marketing services
          that transform your ideas into reality.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center slide-in" style={{ animationDelay: '0.6s' }}>
          <button
            onClick={() => onNavigate('services')}
            className="group px-8 py-4 bg-gradient-to-r from-[#00FF88] to-[#00C2FF] text-[#0D1117] rounded-lg font-semibold flex items-center gap-2 hover:scale-105 transition-all glow-border"
          >
            <Sparkles className="w-5 h-5" />
            Explore Services
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => onNavigate('portfolio')}
            className="px-8 py-4 bg-[#161B22] border border-[#30363D] text-[#00FF88] rounded-lg font-semibold hover:border-[#00FF88] transition-all glow-hover"
          >
            View Portfolio
          </button>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 slide-in" style={{ animationDelay: '0.8s' }}>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#00FF88] mb-2">100+</div>
            <div className="text-sm text-[#C9D1D9]/70">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#00C2FF] mb-2">50+</div>
            <div className="text-sm text-[#C9D1D9]/70">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#00FF88] mb-2">5+</div>
            <div className="text-sm text-[#C9D1D9]/70">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#00C2FF] mb-2">24/7</div>
            <div className="text-sm text-[#C9D1D9]/70">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  );
}
