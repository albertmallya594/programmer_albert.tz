import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';
import { supabase, Service } from '../../lib/supabase';

export default function ServicesTab() {
  const [services, setServices] = useState<Service[]>([]);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: 'Code2',
    is_active: true,
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    const { data } = await supabase
      .from('services')
      .select('*')
      .order('order_index');

    if (data) setServices(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingService) {
      const { error } = await supabase
        .from('services')
        .update(formData)
        .eq('id', editingService.id);

      if (!error) {
        resetForm();
        loadServices();
      }
    } else {
      const { error } = await supabase.from('services').insert({
        ...formData,
        order_index: services.length + 1,
      });

      if (!error) {
        resetForm();
        loadServices();
      }
    }
  };

  const deleteService = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service?')) return;

    const { error } = await supabase.from('services').delete().eq('id', id);

    if (!error) {
      loadServices();
    }
  };

  const toggleActive = async (service: Service) => {
    const { error } = await supabase
      .from('services')
      .update({ is_active: !service.is_active })
      .eq('id', service.id);

    if (!error) {
      loadServices();
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      icon: 'Code2',
      is_active: true,
    });
    setEditingService(null);
    setShowForm(false);
  };

  const startEdit = (service: Service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      description: service.description,
      icon: service.icon,
      is_active: service.is_active,
    });
    setShowForm(true);
  };

  const iconOptions = ['Code2', 'Palette', 'Network', 'TrendingUp', 'Laptop', 'Briefcase'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Services Management</h1>
          <p className="text-[#C9D1D9]/70">Manage your service offerings</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-gradient-to-r from-[#00FF88] to-[#00C2FF] text-[#0D1117] rounded-lg font-medium flex items-center gap-2 hover:scale-105 transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-[#161B22] border border-[#30363D] rounded-xl p-6 card-hover"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold text-white">{service.title}</h3>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  service.is_active
                    ? 'bg-green-400/10 text-green-400'
                    : 'bg-gray-400/10 text-gray-400'
                }`}
              >
                {service.is_active ? 'Active' : 'Inactive'}
              </span>
            </div>

            <p className="text-[#C9D1D9]/70 text-sm mb-4 line-clamp-3">{service.description}</p>

            <div className="flex gap-2">
              <button
                onClick={() => startEdit(service)}
                className="flex-1 px-3 py-2 bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] rounded-lg hover:bg-[#00FF88] hover:text-[#0D1117] transition-all text-sm font-medium flex items-center justify-center gap-2"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={() => toggleActive(service)}
                className="px-3 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg hover:border-[#00C2FF] transition-all"
              >
                {service.is_active ? (
                  <EyeOff className="w-4 h-4 text-[#C9D1D9]" />
                ) : (
                  <Eye className="w-4 h-4 text-[#C9D1D9]" />
                )}
              </button>
              <button
                onClick={() => deleteService(service.id)}
                className="px-3 py-2 bg-[#FF4B4B]/10 border border-[#FF4B4B]/30 rounded-lg hover:bg-[#FF4B4B] transition-all"
              >
                <Trash2 className="w-4 h-4 text-[#FF4B4B]" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#161B22] border border-[#30363D] rounded-xl max-w-md w-full p-6 slide-in">
            <h3 className="text-2xl font-bold text-white mb-6">
              {editingService ? 'Edit Service' : 'Add New Service'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#C9D1D9] mb-2">Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
                  placeholder="Service title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#C9D1D9] mb-2">Description</label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors resize-none"
                  placeholder="Service description"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#C9D1D9] mb-2">Icon</label>
                <select
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
                >
                  {iconOptions.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-4 h-4 rounded border-[#30363D] bg-[#0D1117]"
                />
                <label htmlFor="is_active" className="text-sm text-[#C9D1D9]">
                  Active
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 px-4 py-2 bg-[#0D1117] border border-[#30363D] text-[#C9D1D9] rounded-lg hover:bg-[#30363D] transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-[#00FF88] to-[#00C2FF] text-[#0D1117] rounded-lg font-semibold hover:scale-105 transition-all"
                >
                  {editingService ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
