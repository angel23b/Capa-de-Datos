import PlaceholderPage from '../components/PlaceholderPage';

export default function AdminPetsPage() {
  return (
    <PlaceholderPage
      eyebrow="Mascotas"
      title="Gestión de mascotas"
      description="Administra fichas clínicas, vacunas, controles y relaciones con sus dueños."
      points={[
        'Se puede integrar historial clínico por mascota.',
        'El diseño ya está preparado para listados y formularios.',
        'Más adelante añadiremos fotos, razas y alertas de salud.',
      ]}
      actionTo="/admin/veterinarians"
      actionLabel="Ver veterinarios"
    />
  );
}