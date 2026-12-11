import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Star } from 'lucide-react';
import { supabase, Portfolio } from '../../lib/supabase';

export default function PortfolioTab() {
  const [portfolio, setPortfolio] = useState<Portfolio[]>([]);
  const [editingProject, setEditingProject] = useState<Portfolio | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    image_url: '',
    project_link: '',
    is_featured: false,
  });

  useEffect(() => {
    loadPortfolio();
  }, []);

  const loadPortfolio = async () => {
    const { data } = await supabase
      .from('portfolio')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) setPortfolio(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingProject) {
      const { error } = await supabase
        .from('portfolio')
        .update(formData)
        .eq('id', editingProject.id);

      if (!error) {
        resetForm();
        loadPortfolio();
      }
    } else {
      const { error } = await supabase.from('portfolio').insert(formData);

      if (!error) {
        resetForm();
        loadPortfolio();
      }
    }
  };

  const deleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    const { error } = await supabase.from('portfolio').delete().eq('id', id);

    if (!error) {
      loadPortfolio();
    }
  };

  const toggleFeatured = async (project: Portfolio) => {
    const { error } = await supabase
      .from('portfolio')
      .update({ is_featured: !project.is_featured })
      .eq('id', project.id);

    if (!error) {
      loadPortfolio();
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: '',
      image_url: '',
      project_link: '',
      is_featured: false,
    });
    setEditingProject(null);
    setShowForm(false);
  };

  const startEdit = (project: Portfolio) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      category: project.category,
      image_url: project.image_url,
      project_link: project.project_link || '',
      is_featured: project.is_featured,
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Portfolio Management</h1>
          <p className="text-[#C9D1D9]/70">Showcase your best work</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-gradient-to-r from-[#00FF88] to-[#00C2FF] text-[#0D1117] rounded-lg font-medium flex items-center gap-2 hover:scale-105 transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolio.map((project) => (
          <div
            key={project.id}
            className="bg-[#161B22] border border-[#30363D] rounded-xl overflow-hidden card-hover"
          >
            <div className="relative h-48 bg-gradient-to-br from-[#00FF88]/20 to-[#00C2FF]/20">
              {project.image_url ? (
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-6xl">🖥️</span>
                </div>
              )}
              {project.is_featured && (
                <div className="absolute top-2 right-2 p-2 bg-[#00FF88] rounded-full">
                  <Star className="w-4 h-4 text-[#0D1117] fill-current" />
                </div>
              )}
            </div>

            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  <span className="text-sm text-[#00C2FF]">{project.category}</span>
                </div>
              </div>

              <p className="text-[#C9D1D9]/70 text-sm mb-4 line-clamp-2">{project.description}</p>

              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(project)}
                  className="flex-1 px-3 py-2 bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] rounded-lg hover:bg-[#00FF88] hover:text-[#0D1117] transition-all text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => toggleFeatured(project)}
                  className="px-3 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg hover:border-[#00C2FF] transition-all"
                >
                  <Star
                    className={`w-4 h-4 ${
                      project.is_featured ? 'text-[#00FF88] fill-current' : 'text-[#C9D1D9]'
                    }`}
                  />
                </button>
                <button
                  onClick={() => deleteProject(project.id)}
                  className="px-3 py-2 bg-[#FF4B4B]/10 border border-[#FF4B4B]/30 rounded-lg hover:bg-[#FF4B4B] transition-all"
                >
                  <Trash2 className="w-4 h-4 text-[#FF4B4B]" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#161B22] border border-[#30363D] rounded-xl max-w-md w-full p-6 slide-in max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-white mb-6">
              {editingProject ? 'Edit Project' : 'Add New Project'}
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
                  placeholder="Project title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#C9D1D9] mb-2">Category</label>
                <input
                  type="text"
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
                  placeholder="e.g. Web Development"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#C9D1D9] mb-2">Description</label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors resize-none"
                  placeholder="Project description"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#C9D1D9] mb-2">Image URL</label>
                <input
                  type="url"
                  required
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  className="w-full px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#C9D1D9] mb-2">
                  Project Link (Optional)
                </label>
                <input
                  type="url"
                  value={formData.project_link}
                  onChange={(e) => setFormData({ ...formData, project_link: e.target.value })}
                  className="w-full px-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-white focus:border-[#00FF88] focus:outline-none transition-colors"
                  placeholder="https://project-url.com"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="is_featured"
                  checked={formData.is_featured}
                  onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                  className="w-4 h-4 rounded border-[#30363D] bg-[#0D1117]"
                />
                <label htmlFor="is_featured" className="text-sm text-[#C9D1D9]">
                  Featured Project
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
                  {editingProject ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
