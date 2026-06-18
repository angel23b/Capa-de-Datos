import PlaceholderPage from '../components/PlaceholderPage';

export default function AdminReportsPage() {
  return (
    <PlaceholderPage
      eyebrow="Reportes"
      title="Reportes e inteligencia operativa"
      description="Estructura base para métricas de desempeño, ventas, citas, inventario y comportamiento de usuarios."
      points={[
        'Se pueden incluir gráficos de evolución y comparativas.',
        'También será posible exportar datos y consolidar indicadores.',
        'La capa visual ya soporta paneles complejos y responsivos.',
      ]}
      actionTo="/admin"
      actionLabel="Volver al dashboard"
    />
  );
}