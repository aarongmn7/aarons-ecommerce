import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Cart } from './pages/Cart';
import { AdminDashboard } from './pages/AdminDashboard';
import { Login } from './pages/Login';

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col items-center gap-8 md:gap-16 min-h-screen w-full bg-background text-main font-sans">
        <Navbar />
        <main className="feed-container w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
