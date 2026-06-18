import PlaceholderPage from '../components/PlaceholderPage';

export default function AdminVeterinariansPage() {
  return (
    <PlaceholderPage
      eyebrow="Veterinarios"
      title="Gestión de veterinarios"
      description="Organiza disponibilidad, especialidades y agenda de profesionales dentro de la plataforma."
      points={[
        'En la siguiente etapa se añadirá asignación por horario.',
        'También podremos gestionar especialidades y carga de trabajo.',
        'Este módulo alimentará las reservas de citas del cliente.',
      ]}
      actionTo="/admin/products"
      actionLabel="Ver productos"
    />
  );
}