import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';

export default function AdminLayout() {
  return (
    <div className="app-shell grid min-h-screen lg:grid-cols-[280px_1fr]">
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      <div className="flex min-h-screen flex-col">
        <div className="border-b border-[color:var(--app-border)] bg-[color:var(--app-surface)]/90 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--app-text-muted)]">Pet Center</p>
              <h1 className="text-lg font-black text-[color:var(--app-text)]">Admin Panel</h1>
            </div>
            <div className="scale-95 origin-right">
              <Sidebar />
            </div>
          </div>
        </div>

        <motion.main
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex-1"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
}