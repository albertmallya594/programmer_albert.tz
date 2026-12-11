import { useState, useEffect } from 'react';
import { ShoppingBag, MessageSquare, Briefcase, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { supabase, Order } from '../../lib/supabase';

export default function DashboardTab() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalMessages: 0,
    unreadMessages: 0,
  });
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    const [ordersRes, messagesRes, recentRes] = await Promise.all([
      supabase.from('orders').select('status'),
      supabase.from('messages').select('is_read'),
      supabase
        .from('orders')
        .select('*, service:services(title)')
        .order('created_at', { ascending: false })
        .limit(5),
    ]);

    if (ordersRes.data) {
      setStats((prev) => ({
        ...prev,
        totalOrders: ordersRes.data.length,
        pendingOrders: ordersRes.data.filter((o) => o.status === 'pending').length,
        completedOrders: ordersRes.data.filter((o) => o.status === 'completed').length,
      }));
    }

    if (messagesRes.data) {
      setStats((prev) => ({
        ...prev,
        totalMessages: messagesRes.data.length,
        unreadMessages: messagesRes.data.filter((m) => !m.is_read).length,
      }));
    }

    if (recentRes.data) {
      setRecentOrders(recentRes.data as any);
    }
  };

  const statCards = [
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingBag,
      color: 'from-[#00FF88] to-[#00C2FF]',
      iconBg: 'bg-[#00FF88]/20',
    },
    {
      title: 'Pending Orders',
      value: stats.pendingOrders,
      icon: Clock,
      color: 'from-[#00C2FF] to-[#00FF88]',
      iconBg: 'bg-[#00C2FF]/20',
    },
    {
      title: 'Completed',
      value: stats.completedOrders,
      icon: CheckCircle,
      color: 'from-[#00FF88] to-[#00C2FF]',
      iconBg: 'bg-[#00FF88]/20',
    },
    {
      title: 'Unread Messages',
      value: stats.unreadMessages,
      icon: MessageSquare,
      color: 'from-[#00C2FF] to-[#00FF88]',
      iconBg: 'bg-[#00C2FF]/20',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'text-yellow-400 bg-yellow-400/10';
      case 'in_progress':
        return 'text-blue-400 bg-blue-400/10';
      case 'completed':
        return 'text-green-400 bg-green-400/10';
      case 'cancelled':
        return 'text-red-400 bg-red-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-[#C9D1D9]/70">Welcome back! Here's what's happening.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <div
            key={index}
            className="bg-[#161B22] border border-[#30363D] rounded-xl p-6 card-hover"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg ${card.iconBg} flex items-center justify-center`}>
                <card.icon className="w-6 h-6 text-[#00FF88]" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">{card.value}</div>
            <div className="text-sm text-[#C9D1D9]/70">{card.title}</div>
          </div>
        ))}
      </div>

      <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Recent Orders</h2>

        {recentOrders.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingBag className="w-12 h-12 text-[#C9D1D9]/30 mx-auto mb-4" />
            <p className="text-[#C9D1D9]/70">No orders yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-4 bg-[#0D1117] border border-[#30363D] rounded-lg hover:border-[#00FF88]/30 transition-colors"
              >
                <div className="flex-1">
                  <div className="font-medium text-white mb-1">{order.client_name}</div>
                  <div className="text-sm text-[#C9D1D9]/70">
                    {(order as any).service?.title || 'Service'}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-sm text-[#C9D1D9]/70">
                    {new Date(order.created_at).toLocaleDateString()}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
