import { useState, useEffect } from 'react';
import api from '../lib/axios';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';

export function AdminDashboard() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '', image_url: '' });

  useEffect(() => {
    if (!user || user.role !== 'ADMIN') {
      navigate('/');
      return;
    }
    fetchProducts();
  }, [user, navigate]);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, price: parseInt(form.price), stock: parseInt(form.stock) };
      await api.post('/products', payload);
      fetchProducts();
      setForm({ name: '', description: '', price: '', stock: '', image_url: '' });
    } catch (err) {
      alert('Erro ao criar produto: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  if (!user || user.role !== 'ADMIN') return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-main mb-8">Painel Administrativo</h1>
      
      <div className="bg-card rounded-2xl shadow-sm border border-border p-6 mb-12">
        <h2 className="text-xl font-bold text-main mb-4">Novo Produto</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-main mb-1">Nome</label>
            <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full border-border bg-background text-main rounded-md shadow-sm p-2 border" />
          </div>
          <div>
            <label className="block text-sm font-medium text-main mb-1">Imagem URL</label>
            <input value={form.image_url} onChange={e => setForm({...form, image_url: e.target.value})} className="w-full border-border bg-background text-main rounded-md shadow-sm p-2 border" />
          </div>
          <div>
            <label className="block text-sm font-medium text-main mb-1">Preço (Centavos)</label>
            <input required type="number" min="1" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="w-full border-border bg-background text-main rounded-md shadow-sm p-2 border" />
          </div>
          <div>
            <label className="block text-sm font-medium text-main mb-1">Estoque</label>
            <input required type="number" min="0" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} className="w-full border-border bg-background text-main rounded-md shadow-sm p-2 border" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-main mb-1">Descrição</label>
            <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full border-border bg-background text-main rounded-md shadow-sm p-2 border" rows="3"></textarea>
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="bg-primary text-white px-6 py-2 rounded-md font-medium hover:opacity-90">Salvar Produto</button>
          </div>
        </form>
      </div>

      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-card brightness-95 dark:brightness-125">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Produto</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Preço</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Estoque</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-muted uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-card divide-y divide-border">
            {products.map(p => (
              <tr key={p.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-main">{p.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted">{p.price}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted">{p.stock}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => handleDelete(p.id)} className="text-red-600 hover:text-red-500">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
