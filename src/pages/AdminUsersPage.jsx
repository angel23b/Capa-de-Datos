import PlaceholderPage from '../components/PlaceholderPage';

export default function AdminUsersPage() {
  return (
    <PlaceholderPage
      eyebrow="Usuarios"
      title="Gestión de usuarios"
      description="La vista de administración de usuarios está conectada al router y lista para completarse en una siguiente iteración."
      points={[
        'La sesión de administrador ya queda protegida por ruta privada.',
        'El login funciona con la API existente.',
        'Esta pantalla evita bloquear la compilación mientras se reimplementa el módulo.',
      ]}
      actionTo="/admin"
      actionLabel="Volver al dashboard"
    />
  );
}