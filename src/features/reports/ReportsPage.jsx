import { useLocation } from 'react-router-dom';
import { Bar } from 'react-chartjs-2';
import PageHeader from '../../layouts/MainLayout/PageHeader';
import DataTable from '../../components/ui/DataTable/DataTable';
import Card, { CardHeader } from '../../components/ui/Card/Card';
import { useData } from '../../context/DataContext';
import { formatCurrency } from '../../utils/helpers';

const REPORT_DEFS = {
  sales: {
    title: 'Sales Report', module: 'salesInvoice',
    columns: [
      { key: 'number', label: 'Invoice No.', sortable: true },
      { key: 'party', label: 'Customer', sortable: true },
      { key: 'date', label: 'Date', type: 'date', sortable: true },
      { key: 'total', label: 'Amount', type: 'currency', sortable: true },
      { key: 'status', label: 'Status', type: 'status' },
    ],
  },
  purchase: {
    title: 'Purchase Report', module: 'purchaseInvoice',
    columns: [
      { key: 'number', label: 'Invoice No.', sortable: true },
      { key: 'party', label: 'Supplier', sortable: true },
      { key: 'date', label: 'Date', type: 'date', sortable: true },
      { key: 'total', label: 'Amount', type: 'currency', sortable: true },
      { key: 'status', label: 'Status', type: 'status' },
    ],
  },
  inventory: {
    title: 'Inventory Report', module: 'product',
    columns: [
      { key: 'name', label: 'Product', sortable: true, avatar: true },
      { key: 'category', label: 'Category', sortable: true },
      { key: 'openingStock', label: 'Stock', sortable: true },
      { key: 'salePrice', label: 'Sale Price', type: 'currency', sortable: true },
    ],
  },
  customer: {
    title: 'Customer Report', module: 'customer',
    columns: [
      { key: 'name', label: 'Customer', sortable: true, avatar: true },
      { key: 'city', label: 'City', sortable: true },
      { key: 'creditLimit', label: 'Credit Limit', type: 'currency', sortable: true },
      { key: 'status', label: 'Status', type: 'status' },
    ],
  },
  supplier: {
    title: 'Supplier Report', module: 'supplier',
    columns: [
      { key: 'name', label: 'Supplier', sortable: true, avatar: true },
      { key: 'category', label: 'Category', sortable: true },
      { key: 'city', label: 'City' },
      { key: 'status', label: 'Status', type: 'status' },
    ],
  },
  gst: {
    title: 'GST Report', module: 'salesInvoice',
    columns: [
      { key: 'number', label: 'Invoice No.', sortable: true },
      { key: 'party', label: 'Customer', sortable: true },
      { key: 'date', label: 'Date', type: 'date', sortable: true },
      { key: 'total', label: 'Taxable Amount', type: 'currency', sortable: true },
    ],
  },
  employee: {
    title: 'Employee Report', module: 'employee',
    columns: [
      { key: 'name', label: 'Employee', sortable: true, avatar: true },
      { key: 'department', label: 'Department', sortable: true },
      { key: 'designation', label: 'Designation' },
      { key: 'salary', label: 'Salary', type: 'currency', sortable: true },
      { key: 'status', label: 'Status', type: 'status' },
    ],
  },
};

export default function ReportsPage() {
  const location = useLocation();
  const key = location.pathname.split('/').pop();
  const def = REPORT_DEFS[key] || REPORT_DEFS.sales;
  const { list } = useData();
  const rows = list(def.module);

  const numericKey = def.columns.find((c) => c.type === 'currency')?.key;
  const chartData = {
    labels: rows.slice(0, 8).map((r) => r.name || r.number || r.id),
    datasets: [{ label: def.title, data: rows.slice(0, 8).map((r) => Number(r[numericKey] || r.openingStock || 0)), backgroundColor: '#2563EB', borderRadius: 6 }],
  };
  const total = numericKey ? rows.reduce((s, r) => s + Number(r[numericKey] || 0), 0) : rows.length;

  return (
    <div className="page-container">
      <PageHeader
        title={def.title}
        breadcrumb={[{ label: 'Reports', path: '/reports/sales' }, { label: def.title }]}
        subtitle={numericKey ? `Total: ${formatCurrency(total)} across ${rows.length} records` : `${rows.length} records`}
      />
      {rows.length > 0 && (
        <Card style={{ marginBottom: 18 }}>
          <CardHeader title="Overview" />
          <div style={{ height: 260, padding: '16px 6px' }}>
            <Bar data={chartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { grid: { color: '#F1F5F9' } }, x: { grid: { display: false } } } }} />
          </div>
        </Card>
      )}
      <DataTable title={def.title} data={rows} columns={def.columns} />
    </div>
  );
}
