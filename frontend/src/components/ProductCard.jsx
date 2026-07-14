import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

export function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);

  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.price / 100);

  return (
    <div className="group bg-card rounded-2xl shadow-sm border border-border overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-64 bg-gray-100 dark:bg-gray-800 overflow-hidden">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-800 dark:to-gray-900">
            No Image
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            Esgotado
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-main mb-1">{product.name}</h3>
        <p className="text-muted text-sm line-clamp-2 mb-4 h-10">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-extrabold text-main">{formattedPrice}</span>
          <button
            onClick={() => addItem(product)}
            disabled={product.stock === 0}
            className="flex items-center space-x-2 bg-primary hover:opacity-90 disabled:bg-gray-300 disabled:opacity-50 text-white px-4 py-2 rounded-lg font-medium transition-opacity"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
