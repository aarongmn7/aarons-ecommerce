import { Link } from 'react-router-dom';
import { ShoppingCart, User, LogOut } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';

export function Navbar() {
  const items = useCartStore((state) => state.items);
  const { user, logout } = useAuthStore();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600 tracking-tight">
              Lumina
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            {user?.role === 'ADMIN' && (
              <Link to="/admin" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Admin Panel
              </Link>
            )}
            <Link to="/cart" className="relative text-gray-600 hover:text-blue-600 transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            {user ? (
              <button onClick={logout} className="text-gray-600 hover:text-red-600 transition-colors" title="Logout">
                <LogOut className="w-6 h-6" />
              </button>
            ) : (
              <Link to="/login" className="text-gray-600 hover:text-blue-600 transition-colors">
                <User className="w-6 h-6" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
