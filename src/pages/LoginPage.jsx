import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiMail, FiLock, FiShield } from 'react-icons/fi';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import useAuth from '../hooks/useAuth';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, demoCredentials, error, clearError } = useAuth();
  const [formData, setFormData] = useState({ email: demoCredentials.email, password: demoCredentials.password });
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setLocalError('');
    clearError();

    try {
      const result = await login(formData);
      navigate(result.user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (submitError) {
      setLocalError(submitError?.response?.data?.message || 'No pudimos iniciar sesión.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex items-center"
      >
        <div className="space-y-6">
          <span className="inline-flex rounded-full border border-[color:var(--app-border)] bg-[color:var(--app-surface)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--app-primary)]">
            Acceso Seguro
          </span>
          <h1 className="max-w-2xl text-5xl font-black tracking-tight text-[color:var(--app-text)] md:text-7xl">
            Bienvenido a PET CENTER
          </h1>
          <p className="max-w-xl text-lg leading-8 text-[color:var(--app-text-muted)] md:text-xl">
            Ingresa para gestionar tus mascotas, reservar citas, comprar productos y revisar tu historial.
          </p>

          <GlassCard className="p-6">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-[color:var(--app-primary)] p-3 text-white">
                <FiShield />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--app-primary)]">Cuenta demo</p>
                <p className="mt-2 text-sm leading-6 text-[color:var(--app-text-muted)]">
                  Cliente: cliente@petcenter.com / secret123
                </p>
                <p className="mt-1 text-sm leading-6 text-[color:var(--app-text-muted)]">
                  Admin: admin@petcenter.com / secret123
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, delay: 0.05 }}
        className="flex items-center"
      >
        <GlassCard className="w-full p-8">
          <h2 className="text-2xl font-black text-[color:var(--app-text)]">Iniciar sesión</h2>
          <p className="mt-2 text-sm text-[color:var(--app-text-muted)]">
            Accede con tu correo y contraseña para entrar al panel.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block space-y-2">
              <span className="text-sm font-semibold text-[color:var(--app-text)]">Correo electrónico</span>
              <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface-strong)] px-4 py-3">
                <FiMail className="text-[color:var(--app-primary)]" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
                  className="w-full bg-transparent text-sm text-[color:var(--app-text)] outline-none placeholder:text-[color:var(--app-text-muted)]"
                  placeholder="tucorreo@petcenter.com"
                  required
                />
              </div>
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-[color:var(--app-text)]">Contraseña</span>
              <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface-strong)] px-4 py-3">
                <FiLock className="text-[color:var(--app-primary)]" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(event) => setFormData((current) => ({ ...current, password: event.target.value }))}
                  className="w-full bg-transparent text-sm text-[color:var(--app-text)] outline-none placeholder:text-[color:var(--app-text-muted)]"
                  placeholder="••••••••"
                  required
                />
              </div>
            </label>

            {(localError || error) ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {localError || error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[color:var(--app-primary)] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[color:var(--app-primary-strong)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? 'Ingresando...' : 'Entrar al sistema'}
              <FiArrowRight />
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-[color:var(--app-text-muted)]">
            ¿Todavía no tienes cuenta?{' '}
            <Link to="/register" className="font-semibold text-[color:var(--app-primary)]">
              Regístrate aquí
            </Link>
          </div>
        </GlassCard>
      </motion.div>
    </section>
  );
}