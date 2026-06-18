import { useEffect, useState } from 'react';
import { FiCalendar, FiHeart, FiShoppingBag, FiClipboard } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import api from '../services/api';

const defaultStats = [
  { value: '3', label: 'Productos activos', detail: 'Catálogo conectado a la base de datos.', icon: <FiShoppingBag /> },
  { value: '3', label: 'Citas disponibles', detail: 'Horarios reales para reserva.', icon: <FiCalendar /> },
  { value: 'Cliente', label: 'Tipo de cuenta', detail: 'Sesión autenticada correctamente.', icon: <FiHeart /> },
];

export default function DashboardPage() {
  const [stats, setStats] = useState(defaultStats);
  const [activity, setActivity] = useState([
    'Vacuna preventiva para Luna el jueves a las 10:00.',
    'Compra de alimento premium confirmada.',
    'Se actualizó el historial médico de Toby.',
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
      try {
        const { data } = await api.get('/dashboard/summary');
        if (isMounted) {
          setStats([
            {
              value: String(data.stats?.[0]?.value ?? 0),
              label: data.stats?.[0]?.label ?? 'Productos activos',
              detail: 'Catálogo conectado a la base de datos.',
              icon: <FiShoppingBag />,
            },
            {
              value: String(data.stats?.[1]?.value ?? 0),
              label: data.stats?.[1]?.label ?? 'Citas disponibles',
              detail: 'Horarios reales para reserva.',
              icon: <FiCalendar />,
            },
            {
              value: data.user?.role === 'admin' ? 'Admin' : 'Cliente',
              label: 'Tipo de cuenta',
              detail: 'Sesión autenticada correctamente.',
              icon: <FiHeart />,
            },
          ]);
          setActivity(data.recentActivity || []);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Mi cuenta"
        title="Panel del cliente"
        description="Desde aquí se visualiza la información conectada al backend: productos activos, citas disponibles y actividad reciente."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <GlassCard className="p-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--app-primary)]">Actividad reciente</p>
              <h3 className="mt-2 text-2xl font-black text-[color:var(--app-text)]">Últimos movimientos</h3>
            </div>
            <FiClipboard className="text-2xl text-[color:var(--app-primary)]" />
          </div>

          <div className="mt-6 space-y-4">
            {(loading ? ['Cargando actividad real desde la base de datos...'] : activity).map((item) => (
              <div key={item} className="rounded-2xl border border-[color:var(--app-border)] px-4 py-4 text-sm leading-6 text-[color:var(--app-text-muted)]">
                {item}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--app-primary)]">Siguiente acción</p>
          <h3 className="mt-2 text-2xl font-black text-[color:var(--app-text)]">Agenda una cita o compra productos</h3>
          <p className="mt-4 text-[color:var(--app-text-muted)]">
            La información de este panel ya proviene de la API. En la siguiente iteración puede incluir formularios y reservas.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {['Reservar cita', 'Explorar productos', 'Ver historial', 'Agregar mascota'].map((item) => (
              <div key={item} className="rounded-2xl bg-[color:var(--app-bg-end)] px-4 py-3 text-sm font-semibold text-[color:var(--app-text)]">
                {item}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}