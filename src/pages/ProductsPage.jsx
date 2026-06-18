import { useEffect, useState } from 'react';
import { FiShoppingBag, FiFilter, FiPackage } from 'react-icons/fi';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import SectionHeader from '../components/SectionHeader';
import api from '../services/api';
import useCart from '../hooks/useCart';

export default function ProductsPage() {
  const { addItem, itemCount } = useCart();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        const { data } = await api.get('/catalog/products');
        if (isMounted) {
          setItems(data.items || []);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError?.response?.data?.message || 'No fue posible cargar los productos.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = ['all', ...new Set(items.map((product) => product.category))];
  const filteredItems = categoryFilter === 'all' ? items : items.filter((product) => product.category === categoryFilter);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Tienda"
        title="Productos para mascotas"
        description="Catálogo conectado a la base de datos con acciones reales para agregar productos al carrito."
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface)] px-4 py-3 text-sm font-semibold text-[color:var(--app-text)]">
          <FiPackage className="text-[color:var(--app-primary)]" />
          {items.length} productos disponibles
        </div>
        <div className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface)] px-4 py-3 text-sm font-semibold text-[color:var(--app-text)]">
          <FiShoppingBag className="text-[color:var(--app-primary)]" />
          {itemCount} productos en carrito
        </div>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-3">
        <FiFilter className="text-[color:var(--app-primary)]" />
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setCategoryFilter(category)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              categoryFilter === category
                ? 'bg-[color:var(--app-primary)] text-white'
                : 'bg-[color:var(--app-surface)] text-[color:var(--app-text-muted)] hover:text-[color:var(--app-text)]'
            }`}
          >
            {category === 'all' ? 'Todas' : category}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <GlassCard key={index} className="h-64 animate-pulse p-6" />
          ))}
        </div>
      ) : error ? (
        <GlassCard className="p-6 text-sm text-red-600">{error}</GlassCard>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((product) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="soft-card rounded-3xl p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[color:var(--app-primary)]/10 px-3 py-1 text-xs font-semibold text-[color:var(--app-primary)]">
                  {product.category}
                </span>
                <span className="text-sm font-semibold text-[color:var(--app-text-muted)]">Stock {product.stock}</span>
              </div>

              <h3 className="mt-5 text-xl font-black text-[color:var(--app-text)]">{product.name}</h3>
              <p className="mt-3 min-h-[72px] text-sm leading-6 text-[color:var(--app-text-muted)]">{product.description}</p>

              <div className="mt-6 flex items-center justify-between">
                <p className="text-2xl font-black text-[color:var(--app-text)]">${product.price.toFixed(2)}</p>
                <button
                  type="button"
                  onClick={() => addItem(product)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[color:var(--app-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[color:var(--app-primary-strong)]"
                >
                  Agregar
                  <FiShoppingBag />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}