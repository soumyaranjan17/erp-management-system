import { useLocation } from 'react-router-dom';
import PageHeader from '../../layouts/MainLayout/PageHeader';
import DataTable from '../../components/ui/DataTable/DataTable';
import Card from '../../components/ui/Card/Card';
import { ProgressBar } from '../../components/ui/Loader/Loader';
import { useData } from '../../context/DataContext';
import { formatCurrency } from '../../utils/helpers';

const stockColumns = [
  { key: 'name', label: 'Product', sortable: true, avatar: true },
  { key: 'sku', label: 'SKU', sortable: true },
  { key: 'category', label: 'Category', sortable: true },
  { key: 'openingStock', label: 'Current Stock', sortable: true },
  { key: 'reorderLevel', label: 'Reorder Level', sortable: true },
  { key: 'stockValue', label: 'Stock Value', type: 'currency', sortable: true },
];

export default function InventoryPage() {
  const location = useLocation();
  const { list } = useData();
  const products = list('product').map((p) => ({ ...p, stockValue: (Number(p.openingStock) || 0) * (Number(p.purchasePrice) || 0) }));

  if (location.pathname.endsWith('batch-serial')) return <BatchSerialView products={products} />;

  const isLowStock = location.pathname.endsWith('low-stock');
  const rows = isLowStock ? products.filter((p) => Number(p.openingStock) <= Number(p.reorderLevel)) : products;
  const totalValue = products.reduce((s, p) => s + p.stockValue, 0);

  return (
    <div className="page-container">
      <PageHeader
        title={isLowStock ? 'Low Stock Products' : 'Current Stock'}
        breadcrumb={[{ label: 'Inventory', path: '/inventory/current-stock' }, { label: isLowStock ? 'Low Stock' : 'Current Stock' }]}
        subtitle={isLowStock ? 'Products at or below their reorder level' : `Live stock levels across all warehouses · Total value ${formatCurrency(totalValue)}`}
      />
      <DataTable title={isLowStock ? 'Low Stock' : 'Current Stock'} data={rows} columns={stockColumns} />
    </div>
  );
}

function BatchSerialView({ products }) {
  return (
    <div className="page-container">
      <PageHeader
        title="Batch & Serial Tracking"
        breadcrumb={[{ label: 'Inventory', path: '/inventory/current-stock' }, { label: 'Batch & Serial' }]}
        subtitle="Track batch numbers and serialized items per product"
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {products.map((p) => (
          <Card key={p.id} hoverLift>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>{p.name}</div>
            <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)', marginBottom: 12 }}>SKU: {p.sku} · Batch #{p.sku}-B01</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--fs-xs)', marginBottom: 6 }}>
              <span>Available Units</span><strong>{p.openingStock}</strong>
            </div>
            <ProgressBar value={p.openingStock} max={Math.max(p.openingStock, p.reorderLevel * 3, 1)} />
          </Card>
        ))}
      </div>
    </div>
  );
}
