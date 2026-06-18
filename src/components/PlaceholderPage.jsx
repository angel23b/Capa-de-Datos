import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import GlassCard from './GlassCard';
import SectionHeader from './SectionHeader';

export default function PlaceholderPage({ eyebrow, title, description, points = [], actionTo, actionLabel }) {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <GlassCard className="p-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <h3 className="text-2xl font-bold text-[color:var(--app-text)]">Base lista para seguir construyendo</h3>
              <p className="mt-4 max-w-2xl text-[color:var(--app-text-muted)]">
                Este módulo ya está conectado al router y preparado para recibir la implementación funcional en la siguiente iteración.
              </p>

              {points.length ? (
                <ul className="mt-6 space-y-3 text-sm text-[color:var(--app-text-muted)]">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[color:var(--app-primary)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="rounded-3xl border border-[color:var(--app-border)] bg-[color:var(--app-bg-end)] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--app-primary)]">Siguiente paso</p>
              <p className="mt-3 text-base leading-7 text-[color:var(--app-text-muted)]">
                La próxima entrega puede convertir esta vista en una pantalla operativa con datos, formularios y acciones reales.
              </p>
              {actionTo && actionLabel ? (
                <Link
                  to={actionTo}
                  className="mt-6 inline-flex items-center justify-center rounded-2xl bg-[color:var(--app-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--app-primary-strong)]"
                >
                  {actionLabel}
                </Link>
              ) : null}
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </section>
  );
}