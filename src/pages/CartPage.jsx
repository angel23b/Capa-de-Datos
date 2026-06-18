import { Link } from 'react-router-dom';
import { FiTrash2, FiShoppingCart } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import SectionHeader from '../components/SectionHeader';
import useCart from '../hooks/useCart';

export default function CartPage() {
  const { items, subtotal, itemCount, removeItem, clearCart } = useCart();

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Carrito"
        title="Carrito de compras"
        description="Los productos agregados desde la tienda ya se administran en contexto y puedes ver el resumen aquí mismo."
      />

      <div className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface)] px-4 py-3 text-sm font-semibold text-[color:var(--app-text)]">
        <FiShoppingCart className="text-[color:var(--app-primary)]" />
        {itemCount} productos en el carrito
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-xl font-black text-[color:var(--app-text)]">Productos seleccionados</h3>
            <button
              type="button"
              onClick={clearCart}
              className="rounded-2xl border border-[color:var(--app-border)] px-4 py-2 text-sm font-semibold text-[color:var(--app-text-muted)] transition hover:text-[color:var(--app-text)]"
            >
              Vaciar carrito
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {items.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[color:var(--app-border)] px-6 py-10 text-center text-sm text-[color:var(--app-text-muted)]">
                Tu carrito está vacío. Ve a la tienda para agregar productos.
                <div className="mt-6">
                  <Link to="/products" className="inline-flex items-center rounded-2xl bg-[color:var(--app-primary)] px-5 py-3 text-sm font-semibold text-white">
                    Ir a productos
                  </Link>
                </div>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex flex-col gap-4 rounded-3xl border border-[color:var(--app-border)] p-5 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-lg font-bold text-[color:var(--app-text)]">{item.name}</p>
                    <p className="mt-1 text-sm text-[color:var(--app-text-muted)]">Cantidad: {item.quantity}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-base font-bold text-[color:var(--app-text)]">${(item.price * item.quantity).toFixed(2)}</p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="inline-flex items-center gap-2 rounded-2xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      <FiTrash2 />
                      Quitar
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-xl font-black text-[color:var(--app-text)]">Resumen de compra</h3>
          <div className="mt-6 space-y-4 text-sm text-[color:var(--app-text-muted)]">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-[color:var(--app-text)]">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Envío</span>
              <span className="font-semibold text-[color:var(--app-text)]">$0.00</span>
            </div>
            <div className="flex items-center justify-between border-t border-[color:var(--app-border)] pt-4 text-base">
              <span className="font-semibold text-[color:var(--app-text)]">Total</span>
              <span className="font-black text-[color:var(--app-text)]">${subtotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={!items.length}
            className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-[color:var(--app-primary)] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[color:var(--app-primary-strong)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Finalizar compra
          </button>
        </GlassCard>
      </div>
    </section>
  );
}