import { Code2, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#161B22] border-t border-[#30363D] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00FF88] to-[#00C2FF] flex items-center justify-center">
              <Code2 className="w-5 h-5 text-[#0D1117]" />
            </div>
            <span className="text-lg font-bold gradient-text">Programmer Albert</span>
          </div>

          <p className="text-[#C9D1D9]/70 text-sm text-center">
            We Design, Code, and Innovate in 3D
          </p>

          <div className="flex items-center gap-2 text-[#C9D1D9]/70 text-sm">
            <span>Built with</span>
            <Heart className="w-4 h-4 text-[#FF4B4B] fill-current" />
            <span>by Programmer Albert</span>
          </div>

          <p className="text-[#C9D1D9]/50 text-xs">
            &copy; {new Date().getFullYear()} Programmer Albert. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
