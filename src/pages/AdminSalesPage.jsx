import PlaceholderPage from '../components/PlaceholderPage';

export default function AdminSalesPage() {
  return (
    <PlaceholderPage
      eyebrow="Ventas"
      title="Seguimiento de ventas"
      description="Centraliza ventas, comprobantes, devoluciones y métricas comerciales del negocio."
      points={[
        'Se podrá conectar a compras y pagos.',
        'La vista está lista para gráficos y KPIs.',
        'Luego podremos agregar exportación y detalle por pedido.',
      ]}
      actionTo="/admin/reports"
      actionLabel="Ver reportes"
    />
  );
}