import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiBox, FiRefreshCw, FiTrash2, FiEdit3, FiPlus, FiSave } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import SectionHeader from '../components/SectionHeader';
import api from '../services/api';

const emptyForm = {
  name: '',
  category: '',
  price: '',
  stock: '',
  status: 'active',
  description: '',
};

export default function AdminProductsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  async function loadProducts() {
    setLoading(true);
    setError('');

    try {
      const { data } = await api.get('/admin/products');
      setItems(data.items || []);
    } catch (requestError) {
      setError(requestError?.response?.data?.message || 'No fue posible cargar los productos administrados.');
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setFormData(emptyForm);
    setEditingId(null);
  }

  function startEdit(product) {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      status: product.status,
      description: product.description || '',
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
    };

    try {
      if (editingId) {
        await api.put(`/admin/products/${editingId}`, payload);
      } else {
        await api.post('/admin/products', payload);
      }

      resetForm();
      await loadProducts();
    } catch (requestError) {
      setError(requestError?.response?.data?.message || 'No fue posible guardar el producto.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(productId) {
    const confirmDelete = window.confirm('¿Seguro que quieres eliminar este producto?');

    if (!confirmDelete) {
      return;
    }

    setError('');

    try {
      await api.delete(`/admin/products/${productId}`);
      if (editingId === productId) {
        resetForm();
      }
      await loadProducts();
    } catch (requestError) {
      setError(requestError?.response?.data?.message || 'No fue posible eliminar el producto.');
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Productos"
        title="Gestión de productos"
        description="Catálogo administrable conectado al backend. Aquí ya ves datos reales de la base de datos y no contenido simulado."
      />

      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface)] px-4 py-3 text-sm font-semibold text-[color:var(--app-text)]">
          <FiBox className="text-[color:var(--app-primary)]" />
          {items.length} productos en base de datos
        </div>
        <button
          type="button"
          onClick={loadProducts}
          className="inline-flex items-center gap-2 rounded-2xl bg-[color:var(--app-primary)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--app-primary-strong)]"
        >
          <FiRefreshCw />
          Actualizar
        </button>
      </div>

      <GlassCard className="mb-8 p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-[color:var(--app-primary)] p-3 text-white">
            {editingId ? <FiEdit3 /> : <FiPlus />}
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--app-primary)]">
              {editingId ? 'Editar producto' : 'Nuevo producto'}
            </p>
            <h3 className="mt-1 text-2xl font-black text-[color:var(--app-text)]">
              {editingId ? 'Actualizar inventario' : 'Crear producto en catálogo'}
            </h3>
          </div>
        </div>

        <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[color:var(--app-text)]">Nombre</span>
            <input
              type="text"
              value={formData.name}
              onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
              className="w-full rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface-strong)] px-4 py-3 text-sm text-[color:var(--app-text)] outline-none"
              placeholder="Alimento Premium Adulto"
              required
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[color:var(--app-text)]">Categoría</span>
            <input
              type="text"
              value={formData.category}
              onChange={(event) => setFormData((current) => ({ ...current, category: event.target.value }))}
              className="w-full rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface-strong)] px-4 py-3 text-sm text-[color:var(--app-text)] outline-none"
              placeholder="Alimento"
              required
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[color:var(--app-text)]">Precio</span>
            <input
              type="number"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={(event) => setFormData((current) => ({ ...current, price: event.target.value }))}
              className="w-full rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface-strong)] px-4 py-3 text-sm text-[color:var(--app-text)] outline-none"
              placeholder="42.50"
              required
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[color:var(--app-text)]">Stock</span>
            <input
              type="number"
              min="0"
              value={formData.stock}
              onChange={(event) => setFormData((current) => ({ ...current, stock: event.target.value }))}
              className="w-full rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface-strong)] px-4 py-3 text-sm text-[color:var(--app-text)] outline-none"
              placeholder="18"
              required
            />
          </label>

          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-semibold text-[color:var(--app-text)]">Descripción</span>
            <textarea
              value={formData.description}
              onChange={(event) => setFormData((current) => ({ ...current, description: event.target.value }))}
              className="min-h-28 w-full rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface-strong)] px-4 py-3 text-sm text-[color:var(--app-text)] outline-none"
              placeholder="Descripción del producto"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[color:var(--app-text)]">Estado</span>
            <select
              value={formData.status}
              onChange={(event) => setFormData((current) => ({ ...current, status: event.target.value }))}
              className="w-full rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface-strong)] px-4 py-3 text-sm text-[color:var(--app-text)] outline-none"
            >
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
            </select>
          </label>

          <div className="flex items-end gap-3 md:col-span-2 md:justify-end">
            {editingId ? (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-2xl border border-[color:var(--app-border)] px-5 py-3 text-sm font-semibold text-[color:var(--app-text-muted)] transition hover:text-[color:var(--app-text)]"
              >
                Cancelar
              </button>
            ) : null}
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-2xl bg-[color:var(--app-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--app-primary-strong)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <FiSave />
              {saving ? 'Guardando...' : editingId ? 'Actualizar producto' : 'Crear producto'}
            </button>
          </div>
        </form>
      </GlassCard>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <GlassCard key={index} className="h-48 animate-pulse p-6" />
          ))}
        </div>
      ) : error ? (
        <GlassCard className="p-6 text-sm text-red-600">{error}</GlassCard>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((product) => (
            <motion.article key={product.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="soft-card rounded-3xl p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[color:var(--app-primary)]/10 px-3 py-1 text-xs font-semibold text-[color:var(--app-primary)]">
                  {product.category}
                </span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${product.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-200 text-gray-700'}`}>
                  {product.status}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-black text-[color:var(--app-text)]">{product.name}</h3>
              <p className="mt-3 min-h-[72px] text-sm leading-6 text-[color:var(--app-text-muted)]">{product.description}</p>

              <div className="mt-6 flex items-center justify-between text-sm font-semibold text-[color:var(--app-text-muted)]">
                <span>Stock: {product.stock}</span>
                <span>${product.price.toFixed(2)}</span>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => startEdit(product)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[color:var(--app-border)] px-4 py-2.5 text-sm font-semibold text-[color:var(--app-text)] transition hover:border-[color:var(--app-primary)]"
                >
                  <FiEdit3 />
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(product.id)}
                  className="inline-flex items-center justify-center rounded-2xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <FiTrash2 />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}