import { ReactNode, useState } from 'react';
import { LayoutDashboard, ShoppingBag, Briefcase, Image, MessageSquare, LogOut, Menu, X, Code2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface AdminLayoutProps {
  children: ReactNode;
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export default function AdminLayout({ children, currentTab, onTabChange }: AdminLayoutProps) {
  const { user, signOut } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'portfolio', label: 'Portfolio', icon: Image },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
  ];

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D1117]">
      <div className="fixed top-0 left-0 right-0 z-40 h-16 bg-[#161B22] border-b border-[#30363D] flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-[#30363D] transition-colors"
          >
            {sidebarOpen ? <X className="w-6 h-6 text-[#C9D1D9]" /> : <Menu className="w-6 h-6 text-[#C9D1D9]" />}
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00FF88] to-[#00C2FF] flex items-center justify-center">
              <Code2 className="w-5 h-5 text-[#0D1117]" />
            </div>
            <span className="font-bold gradient-text">Admin Panel</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-medium text-white">{user?.full_name}</div>
            <div className="text-xs text-[#C9D1D9]/70">{user?.role}</div>
          </div>
          <button
            onClick={handleSignOut}
            className="p-2 rounded-lg bg-[#30363D] hover:bg-[#FF4B4B] transition-colors group"
          >
            <LogOut className="w-5 h-5 text-[#C9D1D9] group-hover:text-white" />
          </button>
        </div>
      </div>

      <div
        className={`fixed top-16 left-0 bottom-0 w-64 bg-[#161B22] border-r border-[#30363D] transition-transform lg:translate-x-0 z-30 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onTabChange(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                currentTab === item.id
                  ? 'bg-gradient-to-r from-[#00FF88]/20 to-[#00C2FF]/20 text-[#00FF88] border border-[#00FF88]/30'
                  : 'text-[#C9D1D9] hover:bg-[#30363D]'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="lg:ml-64 pt-16">
        <div className="p-6">
          {children}
        </div>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
