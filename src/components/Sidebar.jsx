import { NavLink, Link } from 'react-router-dom';
import { FiGrid, FiUsers, FiHeart, FiUserCheck, FiPackage, FiDatabase, FiCalendar, FiDollarSign, FiPieChart } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import { adminNavigation } from '../utils/navigation';

const iconMap = {
  '/admin': FiGrid,
  '/admin/users': FiUsers,
  '/admin/pets': FiHeart,
  '/admin/veterinarians': FiUserCheck,
  '/admin/products': FiPackage,
  '/admin/inventory': FiDatabase,
  '/admin/appointments': FiCalendar,
  '/admin/sales': FiDollarSign,
  '/admin/reports': FiPieChart,
};

const linkClass = ({ isActive }) =>
  [
    'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
    isActive
      ? 'bg-[color:var(--app-primary)] text-white shadow-soft'
      : 'text-[color:var(--app-text-muted)] hover:bg-[color:var(--app-surface)] hover:text-[color:var(--app-text)]',
  ].join(' ');

export default function Sidebar() {
  return (
    <aside className="flex h-full flex-col border-r border-[color:var(--app-border)] bg-[color:var(--app-surface)]/90 backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-[color:var(--app-border)] px-6 py-5">
        <Link to="/admin" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--app-primary),var(--app-accent))] text-white shadow-soft">
            <FiGrid />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--app-text-muted)]">Pet Center</p>
            <h2 className="text-base font-black text-[color:var(--app-text)]">Admin Panel</h2>
          </div>
        </Link>
        <ThemeToggle />
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <nav className="space-y-2">
          {adminNavigation.map((item) => {
            const Icon = iconMap[item.to];

            return (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/admin'}>
                {Icon ? <Icon className="text-base" /> : null}
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[color:var(--app-border)] p-4">
        <div className="rounded-3xl bg-[color:var(--app-bg-end)] p-4">
          <p className="text-sm font-semibold text-[color:var(--app-text)]">Operación centralizada</p>
          <p className="mt-2 text-sm leading-6 text-[color:var(--app-text-muted)]">
            Controla clientes, mascotas, citas, inventario y ventas desde un solo lugar.
          </p>
        </div>
      </div>
    </aside>
  );
}