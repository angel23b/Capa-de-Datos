import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiCheckCircle } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import SectionHeader from '../components/SectionHeader';
import api from '../services/api';

export default function AppointmentsPage() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadSlots() {
      try {
        const { data } = await api.get('/appointments/availability');
        if (isMounted) {
          setSlots(data.slots || []);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError?.response?.data?.message || 'No fue posible cargar los horarios disponibles.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadSlots();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Citas"
        title="Reserva citas veterinarias"
        description="Horarios disponibles cargados desde la base de datos para que el cliente vea disponibilidad real."
      />

      <div className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface)] px-4 py-3 text-sm font-semibold text-[color:var(--app-text)]">
        <FiCalendar className="text-[color:var(--app-primary)]" />
        {slots.length} horarios disponibles
      </div>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <GlassCard key={index} className="h-40 animate-pulse p-6" />
          ))}
        </div>
      ) : error ? (
        <GlassCard className="p-6 text-sm text-red-600">{error}</GlassCard>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {slots.map((slot) => (
            <motion.article key={`${slot.day}-${slot.time}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="soft-card rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[color:var(--app-primary)]/10 px-3 py-1 text-xs font-semibold text-[color:var(--app-primary)]">
                  {slot.day}
                </span>
                <FiClock className="text-[color:var(--app-primary)]" />
              </div>
              <h3 className="mt-5 text-3xl font-black text-[color:var(--app-text)]">{slot.time}</h3>
              <p className="mt-3 text-sm text-[color:var(--app-text-muted)]">Horario disponible para reserva inmediata.</p>
              <button
                type="button"
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[color:var(--app-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[color:var(--app-primary-strong)]"
              >
                Reservar
                <FiCheckCircle />
              </button>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}