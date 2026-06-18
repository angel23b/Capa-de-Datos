import { NavLink, Link } from 'react-router-dom';
import { FiActivity, FiShoppingBag, FiCalendar, FiUser } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import { publicNavigation } from '../utils/navigation';

const linkClass = ({ isActive }) =>
  [
    'rounded-full px-4 py-2 text-sm font-medium transition',
    isActive
      ? 'bg-[color:var(--app-primary)] text-white shadow-soft'
      : 'text-[color:var(--app-text-muted)] hover:bg-[color:var(--app-surface)] hover:text-[color:var(--app-text)]',
  ].join(' ');

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[color:var(--app-border)] bg-[color:var(--app-surface)]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--app-primary),var(--app-accent))] text-white shadow-soft">
            <FiActivity className="text-xl" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--app-text-muted)]">Pet Center</p>
            <h1 className="text-lg font-black tracking-tight text-[color:var(--app-text)]">Vet SaaS Platform</h1>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {publicNavigation.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            to="/login"
            className="hidden items-center gap-2 rounded-2xl border border-[color:var(--app-border)] px-4 py-2.5 text-sm font-semibold text-[color:var(--app-text)] transition hover:border-[color:var(--app-primary)] sm:inline-flex"
          >
            <FiUser />
            Acceso
          </Link>
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 rounded-2xl bg-[color:var(--app-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[color:var(--app-primary-strong)]"
          >
            <FiShoppingBag />
            Carrito
          </Link>
          <Link
            to="/appointments"
            className="hidden items-center gap-2 rounded-2xl bg-[linear-gradient(135deg,var(--app-primary),var(--app-accent))] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 md:inline-flex"
          >
            <FiCalendar />
            Reservar
          </Link>
        </div>
      </div>
    </header>
  );
}