import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[color:var(--app-primary)]">404</p>
      <h1 className="mt-4 text-4xl font-black tracking-tight text-[color:var(--app-text)] md:text-6xl">Página no encontrada</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[color:var(--app-text-muted)] md:text-lg">
        La ruta solicitada no existe en esta primera entrega. Puedes volver al inicio o continuar navegando por la plataforma.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center justify-center rounded-2xl bg-[color:var(--app-primary)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[color:var(--app-primary-strong)]"
      >
        Ir al inicio
      </Link>
    </section>
  );
}