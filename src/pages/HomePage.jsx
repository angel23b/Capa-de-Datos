import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiActivity, FiShoppingCart, FiClock } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import { homeHighlights } from '../utils/navigation';

const featureCards = [
  {
    icon: <FiShield />,
    title: 'Atención segura',
    text: 'Gestión centralizada de pacientes, citas y controles veterinarios.',
  },
  {
    icon: <FiShoppingCart />,
    title: 'Tienda integrada',
    text: 'Compra productos para mascotas con carrito y flujo de compra listo.',
  },
  {
    icon: <FiClock />,
    title: 'Horarios disponibles',
    text: 'Consulta disponibilidad y reserva en minutos desde cualquier dispositivo.',
  },
];

const metrics = [
  { value: '24/7', label: 'Acceso', detail: 'Portal listo para clientes y administradores.' },
  { value: '360°', label: 'Control', detail: 'Citas, inventario, ventas e historial en un solo sitio.' },
  { value: '100%', label: 'Responsive', detail: 'Diseño adaptado a desktop, tablet y móvil.' },
];

export default function HomePage() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-8"
        >
          <span className="inline-flex rounded-full border border-[color:var(--app-border)] bg-[color:var(--app-surface)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--app-primary)]">
            PET CENTER Platform
          </span>

          <div className="space-y-5">
            <h1 className="max-w-3xl text-5xl font-black tracking-tight text-[color:var(--app-text)] md:text-7xl">
              Una plataforma SaaS moderna para la veterinaria del futuro.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[color:var(--app-text-muted)] md:text-xl">
              Centraliza citas, mascotas, compras, inventario y reportes en una experiencia profesional, rápida y preparada para crecer.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-2xl bg-[color:var(--app-primary)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[color:var(--app-primary-strong)]"
            >
              Acceder al sistema
              <FiArrowRight />
            </Link>
            <Link
              to="/appointments"
              className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface)] px-6 py-3.5 text-sm font-semibold text-[color:var(--app-text)] transition hover:border-[color:var(--app-primary)]"
            >
              Reservar cita
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {metrics.map((metric) => (
              <StatCard key={metric.label} {...metric} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="relative"
        >
          <GlassCard className="relative overflow-hidden p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(45,212,191,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(124,58,237,0.18),transparent_32%)]" />
            <div className="relative space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--app-text-muted)]">Panel en vivo</p>
                  <h2 className="mt-2 text-2xl font-black text-[color:var(--app-text)]">Dashboard veterinario</h2>
                </div>
                <div className="rounded-2xl bg-[color:var(--app-primary)] px-4 py-2 text-sm font-semibold text-white">
                  Activo
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {featureCards.map((card) => (
                  <div key={card.title} className="soft-card rounded-3xl p-5">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--app-primary)] text-white">
                      {card.icon}
                    </div>
                    <h3 className="text-lg font-bold text-[color:var(--app-text)]">{card.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[color:var(--app-text-muted)]">{card.text}</p>
                  </div>
                ))}
              </div>

              <div className="soft-card rounded-3xl p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--app-primary)]">Highlights</p>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {homeHighlights.map((highlight) => (
                    <div key={highlight} className="rounded-2xl border border-[color:var(--app-border)] px-4 py-3 text-sm text-[color:var(--app-text-muted)]">
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <div>
        <SectionHeader
          eyebrow="Experiencia completa"
          title="Hecho para clientes, veterinarios y administración"
          description="La base ya contempla navegación clara, animaciones suaves, dark mode y una estructura preparada para seguir ampliando cada módulo una por una."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {[
            'Inicio de sesión y registro de usuarios',
            'Registro de mascotas y agenda de citas',
            'Tienda, carrito, compras e historial',
          ].map((item) => (
            <GlassCard key={item} className="p-6">
              <FiActivity className="text-2xl text-[color:var(--app-primary)]" />
              <p className="mt-4 text-lg font-bold text-[color:var(--app-text)]">{item}</p>
              <p className="mt-2 text-sm leading-6 text-[color:var(--app-text-muted)]">
                Preparado para conectarse con servicios, formularios y API reales en la siguiente fase.
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}