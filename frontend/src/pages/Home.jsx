import { useEffect, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import api from '../lib/axios';

export function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products')
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="flex justify-center py-20"><div className="animate-pulse flex space-x-4"><div className="h-12 w-12 bg-gray-200 rounded-full"></div></div></div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Novos Lançamentos</h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">Explore nossa coleção exclusiva com os melhores produtos e ofertas.</p>
      </div>
      
      {products.length === 0 ? (
        <div className="text-center text-gray-500 py-10">Nenhum produto encontrado.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
