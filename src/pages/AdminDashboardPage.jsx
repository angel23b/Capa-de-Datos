import { useEffect, useState } from 'react';
import { FiUsers, FiHeart, FiPackage, FiDollarSign } from 'react-icons/fi';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import GlassCard from '../components/GlassCard';
import api from '../services/api';

export default function AdminDashboardPage() {
  const [adminStats, setAdminStats] = useState([
    { value: '...', label: 'Usuarios', detail: 'Clientes registrados en la plataforma.', icon: <FiUsers /> },
    { value: '...', label: 'Mascotas', detail: 'Pacientes activos y con seguimiento.', icon: <FiHeart /> },
    { value: '...', label: 'Productos', detail: 'Inventario con seguimiento de stock.', icon: <FiPackage /> },
    { value: '...', label: 'Ventas', detail: 'Monto facturado en el periodo actual.', icon: <FiDollarSign /> },
  ]);

  useEffect(() => {
    let isMounted = true;

    async function loadSummary() {
      const { data } = await api.get('/admin/summary');

      if (isMounted) {
        setAdminStats([
          { value: String(data.users ?? 0), label: 'Usuarios', detail: 'Clientes registrados en la plataforma.', icon: <FiUsers /> },
          { value: String(data.pets ?? 0), label: 'Mascotas', detail: 'Pacientes activos y con seguimiento.', icon: <FiHeart /> },
          { value: String(data.products ?? 0), label: 'Productos', detail: 'Inventario conectado a la base de datos.', icon: <FiPackage /> },
          { value: `$${Number(data.salesThisMonth ?? 0).toLocaleString('es-ES')}`, label: 'Ventas', detail: 'Monto estimado del periodo actual.', icon: <FiDollarSign /> },
        ]);
      }
    }

    loadSummary();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Administración"
        title="Dashboard profesional"
        description="Vista ejecutiva para controlar usuarios, mascotas, veterinarios, productos, inventario, citas, ventas y reportes."
      />

      <div className="grid gap-5 xl:grid-cols-4">
        {adminStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <GlassCard className="p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--app-primary)]">Operaciones críticas</p>
          <h3 className="mt-2 text-2xl font-black text-[color:var(--app-text)]">Módulos de control</h3>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              'Usuarios y permisos',
              'Agenda y profesionales',
              'Inventario y stock',
              'Ventas y reportes',
            ].map((module) => (
              <div key={module} className="rounded-2xl border border-[color:var(--app-border)] px-4 py-4 text-sm font-semibold text-[color:var(--app-text)]">
                {module}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--app-primary)]">Siguiente iteración</p>
          <h3 className="mt-2 text-2xl font-black text-[color:var(--app-text)]">Construiremos cada módulo uno por uno</h3>
          <p className="mt-4 text-[color:var(--app-text-muted)]">
            La base visual y técnica ya está lista para empezar a implementar vistas funcionales con datos reales.
          </p>
        </GlassCard>
      </div>
    </section>
  );
}