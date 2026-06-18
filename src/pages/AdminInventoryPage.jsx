import PlaceholderPage from '../components/PlaceholderPage';

export default function AdminInventoryPage() {
  return (
    <PlaceholderPage
      eyebrow="Inventario"
      title="Control de inventario"
      description="Monitorea stock, reposición, alertas y rotación de productos desde un solo lugar."
      points={[
        'Se pueden sumar alertas de stock bajo.',
        'La API permitirá conectar movimientos y ajustes.',
        'Este módulo cerrará el ciclo entre compras y ventas.',
      ]}
      actionTo="/admin/appointments"
      actionLabel="Ver citas"
    />
  );
}