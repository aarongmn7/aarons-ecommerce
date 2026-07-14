import { Link } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Sun, Moon } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { useTheme } from '../hooks/useTheme';

export function Navbar() {
  const items = useCartStore((state) => state.items);
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useTheme();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="nav-pill">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <img src="/logo.svg" alt="Brand Logo" className="h-8 w-auto dynamic-logo" />
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            {user?.role === 'ADMIN' && (
              <Link to="/admin" className="text-muted hover:text-primary font-medium transition-colors">
                Admin Panel
              </Link>
            )}
            <Link to="/cart" className="relative text-muted hover:text-primary transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            <label className="switch" title="Toggle Theme">
              <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} />
              <span className="slider"></span>
            </label>
            {user ? (
              <button onClick={logout} className="text-muted hover:text-red-600 transition-colors" title="Logout">
                <LogOut className="w-6 h-6" />
              </button>
            ) : (
              <Link to="/login" className="text-muted hover:text-primary transition-colors">
                <User className="w-6 h-6" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
