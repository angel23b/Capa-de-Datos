import PlaceholderPage from '../components/PlaceholderPage';

export default function HistoryPage() {
  return (
    <PlaceholderPage
      eyebrow="Historial"
      title="Historial de citas y compras"
      description="Aquí se consolidará el seguimiento de citas, órdenes, facturación y eventos clínicos del cliente."
      points={[
        'El módulo servirá como base de trazabilidad para clientes y administración.',
        'Se puede enriquecer con filtros por fecha, mascota y tipo de evento.',
        'El layout actual ya deja espacio para tablas y cards de detalle.',
      ]}
      actionTo="/dashboard"
      actionLabel="Volver al panel"
    />
  );
}