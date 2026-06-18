import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiMail, FiLock, FiUser, FiPhone, FiUserCheck } from 'react-icons/fi';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import useAuth from '../hooks/useAuth';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, error, clearError } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'client',
  });
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setLocalError('');
    clearError();

    try {
      const result = await register(formData);
      navigate(result.user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (submitError) {
      setLocalError(submitError?.response?.data?.message || 'No pudimos crear la cuenta.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex items-center order-2 lg:order-1"
      >
        <GlassCard className="w-full p-8">
          <h2 className="text-2xl font-black text-[color:var(--app-text)]">Crear cuenta</h2>
          <p className="mt-2 text-sm text-[color:var(--app-text-muted)]">
            Registra tus datos para acceder al portal de PET CENTER.
          </p>

          <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
            <label className="block space-y-2">
              <span className="text-sm font-semibold text-[color:var(--app-text)]">Nombre completo</span>
              <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface-strong)] px-4 py-3">
                <FiUser className="text-[color:var(--app-primary)]" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
                  className="w-full bg-transparent text-sm text-[color:var(--app-text)] outline-none placeholder:text-[color:var(--app-text-muted)]"
                  placeholder="Andrea Salas"
                  required
                />
              </div>
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-[color:var(--app-text)]">Correo electrónico</span>
              <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface-strong)] px-4 py-3">
                <FiMail className="text-[color:var(--app-primary)]" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
                  className="w-full bg-transparent text-sm text-[color:var(--app-text)] outline-none placeholder:text-[color:var(--app-text-muted)]"
                  placeholder="cliente@petcenter.com"
                  required
                />
              </div>
            </label>

            <div className="grid gap-5 md:grid-cols-2">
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

              <label className="block space-y-2">
                <span className="text-sm font-semibold text-[color:var(--app-text)]">Teléfono</span>
                <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface-strong)] px-4 py-3">
                  <FiPhone className="text-[color:var(--app-primary)]" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(event) => setFormData((current) => ({ ...current, phone: event.target.value }))}
                    className="w-full bg-transparent text-sm text-[color:var(--app-text)] outline-none placeholder:text-[color:var(--app-text-muted)]"
                    placeholder="555-123-4567"
                  />
                </div>
              </label>
            </div>

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-[color:var(--app-text)]">Tipo de cuenta</span>
              <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface-strong)] px-4 py-3">
                <FiUserCheck className="text-[color:var(--app-primary)]" />
                <select
                  value={formData.role}
                  onChange={(event) => setFormData((current) => ({ ...current, role: event.target.value }))}
                  className="w-full bg-transparent text-sm text-[color:var(--app-text)] outline-none"
                >
                  <option value="client">Cliente</option>
                  <option value="veterinarian">Veterinario</option>
                  <option value="admin">Administrador</option>
                </select>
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
              {submitting ? 'Creando cuenta...' : 'Crear cuenta'}
              <FiArrowRight />
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-[color:var(--app-text-muted)]">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="font-semibold text-[color:var(--app-primary)]">
              Inicia sesión
            </Link>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.05 }}
        className="flex items-center order-1 lg:order-2"
      >
        <div className="space-y-6">
          <span className="inline-flex rounded-full border border-[color:var(--app-border)] bg-[color:var(--app-surface)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--app-primary)]">
            Registro Seguro
          </span>
          <h1 className="max-w-2xl text-5xl font-black tracking-tight text-[color:var(--app-text)] md:text-7xl">
            Crea tu cuenta y conecta con tu mascota.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-[color:var(--app-text-muted)] md:text-xl">
            Tendrás acceso a citas, compras, historial y al panel de administración cuando corresponda.
          </p>
        </div>
      </motion.div>
    </section>
  );
}