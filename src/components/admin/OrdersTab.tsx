import { useState, useEffect } from 'react';
import { Eye, Trash2, Search } from 'lucide-react';
import { supabase, Order } from '../../lib/supabase';

export default function OrdersTab() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    filterOrders();
  }, [orders, searchTerm, statusFilter]);

  const loadOrders = async () => {
    const { data } = await supabase
      .from('orders')
      .select('*, service:services(title)')
      .order('created_at', { ascending: false });

    if (data) {
      setOrders(data as any);
    }
  };

  const filterOrders = () => {
    let filtered = orders;

    if (statusFilter !== 'all') {
      filtered = filtered.filter((order) => order.status === statusFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (order) =>
          order.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.client_email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredOrders(filtered);
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', orderId);

    if (!error) {
      loadOrders();
      if (selectedOrder?.id === orderId) {
        setSelectedOrder(null);
      }
    }
  };

  const deleteOrder = async (orderId: string) => {
    if (!confirm('Are you sure you want to delete this order?')) return;

    const { error } = await supabase.from('orders').delete().eq('id', orderId);

    if (!error) {
      loadOrders();
      setSelectedOrder(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
      case 'in_progress':
        return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
      case 'completed':
        return 'text-green-400 bg-green-400/10 border-green-400/30';
      case 'cancelled':
        return 'text-red-400 bg-red-400/10 border-red-400/30';
      default:
        return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Orders Management</h1>
        <p className="text-[#C9D1D9]/70">Manage and track customer orders</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C9D1D9]/50" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-[#161B22] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-3 bg-[#161B22] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="bg-[#161B22] border border-[#30363D] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0D1117]">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#C9D1D9]">Client</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#C9D1D9]">Service</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#C9D1D9]">Status</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[#C9D1D9]">Date</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-[#C9D1D9]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#30363D]">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#0D1117] transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{order.client_name}</div>
                    <div className="text-sm text-[#C9D1D9]/70">{order.client_email}</div>
                  </td>
                  <td className="px-6 py-4 text-[#C9D1D9]">
                    {(order as any).service?.title || 'N/A'}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#C9D1D9]/70 text-sm">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 rounded-lg bg-[#00FF88]/10 hover:bg-[#00FF88] hover:text-[#0D1117] transition-all"
                      >
                        <Eye className="w-4 h-4 text-[#00FF88]" />
                      </button>
                      <button
                        onClick={() => deleteOrder(order.id)}
                        className="p-2 rounded-lg bg-[#FF4B4B]/10 hover:bg-[#FF4B4B] hover:text-white transition-all"
                      >
                        <Trash2 className="w-4 h-4 text-[#FF4B4B]" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredOrders.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[#C9D1D9]/70">No orders found</p>
            </div>
          )}
        </div>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#161B22] border border-[#30363D] rounded-xl max-w-2xl w-full p-6 slide-in max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">Order Details</h3>
                <p className="text-[#C9D1D9]/70">#{selectedOrder.id.slice(0, 8)}</p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 rounded-lg hover:bg-[#30363D] transition-colors text-[#C9D1D9]"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-[#C9D1D9]/70">Client Name</label>
                <div className="text-white font-medium">{selectedOrder.client_name}</div>
              </div>

              <div>
                <label className="text-sm text-[#C9D1D9]/70">Email</label>
                <div className="text-white">{selectedOrder.client_email}</div>
              </div>

              <div>
                <label className="text-sm text-[#C9D1D9]/70">Phone</label>
                <div className="text-white">{selectedOrder.client_phone}</div>
              </div>

              <div>
                <label className="text-sm text-[#C9D1D9]/70">Service</label>
                <div className="text-white">{(selectedOrder as any).service?.title || 'N/A'}</div>
              </div>

              <div>
                <label className="text-sm text-[#C9D1D9]/70 mb-2 block">Description</label>
                <div className="p-4 bg-[#0D1117] border border-[#30363D] rounded-lg text-white">
                  {selectedOrder.description}
                </div>
              </div>

              <div>
                <label className="text-sm text-[#C9D1D9]/70 mb-2 block">Update Status</label>
                <select
                  value={selectedOrder.status}
                  onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value)}
                  className="w-full px-4 py-3 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
