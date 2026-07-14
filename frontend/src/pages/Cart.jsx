import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import api from '../lib/axios';
import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

export function Cart() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const payload = {
        items: items.map(item => ({ productId: item.product.id, quantity: item.quantity }))
      };
      const res = await api.post('/checkout', payload);
      window.location.href = res.data.url; // Redirect to Stripe
    } catch (err) {
      alert('Erro ao iniciar checkout: ' + (err.response?.data?.error || err.message));
    }
  };

  const formattedTotal = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(getTotal() / 100);

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-main mb-4">Seu carrinho está vazio</h2>
        <button onClick={() => navigate('/')} className="text-primary hover:opacity-80 font-medium">Voltar às compras</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-main mb-8">Carrinho de Compras</h1>
      
      <div className="bg-card rounded-2xl shadow-sm border border-border p-6 mb-8">
        {items.map((item) => (
          <div key={item.product.id} className="flex items-center py-4 border-b border-border last:border-0">
            <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg border border-border bg-gray-50 dark:bg-gray-800">
              {item.product.image_url && <img src={item.product.image_url} className="h-full w-full object-cover" />}
            </div>
            <div className="ml-4 flex flex-1 flex-col">
              <div>
                <div className="flex justify-between text-base font-medium text-main">
                  <h3>{item.product.name}</h3>
                  <p className="ml-4">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format((item.product.price * item.quantity) / 100)}</p>
                </div>
              </div>
              <div className="flex flex-1 items-end justify-between text-sm mt-4">
                <div className="flex items-center space-x-2">
                  <span className="text-muted">Qtd</span>
                  <input
                    type="number"
                    min="1"
                    max={item.product.stock}
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value))}
                    className="w-16 border-border bg-background text-main rounded-md shadow-sm text-center border"
                  />
                </div>
                <button type="button" onClick={() => removeItem(item.product.id)} className="font-medium text-red-600 hover:text-red-500 flex items-center">
                  <Trash2 className="w-4 h-4 mr-1" /> Remover
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-2xl shadow-sm border border-border p-6 flex flex-col md:flex-row justify-between items-center">
        <div>
          <p className="text-muted mb-1">Total da compra</p>
          <p className="text-3xl font-extrabold text-main">{formattedTotal}</p>
        </div>
        <div className="mt-6 md:mt-0 flex space-x-4">
          <button onClick={clearCart} className="px-6 py-3 border border-border text-main rounded-xl font-medium hover:opacity-80 transition-colors">
            Limpar
          </button>
          <button onClick={handleCheckout} className="px-8 py-3 bg-primary text-white rounded-xl font-bold hover:opacity-90 transition-opacity shadow-md hover:shadow-lg">
            Finalizar Compra
          </button>
        </div>
      </div>
    </div>
  );
}
