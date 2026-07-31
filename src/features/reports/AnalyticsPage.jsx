import { Line, Doughnut, Bar } from 'react-chartjs-2';
import PageHeader from '../../layouts/MainLayout/PageHeader';
import Card, { CardHeader } from '../../components/ui/Card/Card';
import { useData } from '../../context/DataContext';
import dashboardStyles from '../dashboard/Dashboard.module.css';

export default function AnalyticsPage() {
  const { list } = useData();
  const products = list('product');
  const invoices = list('salesInvoice');

  const months = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
  const growth = { labels: months, datasets: [{ label: 'Customer Growth', data: [12, 15, 19, 22, 27, 31], borderColor: '#06B6D4', backgroundColor: 'rgba(6,182,212,0.1)', fill: true, tension: 0.4 }] };
  const statusSplit = {
    labels: ['Paid', 'Unpaid', 'Overdue'],
    datasets: [{ data: [invoices.filter((i) => i.status === 'Paid').length || 1, invoices.filter((i) => i.status === 'Unpaid').length || 1, invoices.filter((i) => i.status === 'Overdue').length || 1], backgroundColor: ['#22C55E', '#F59E0B', '#EF4444'], borderWidth: 0 }],
  };
  const stockByCategory = {
    labels: [...new Set(products.map((p) => p.category))],
    datasets: [{ label: 'Stock Units', data: [...new Set(products.map((p) => p.category))].map((cat) => products.filter((p) => p.category === cat).reduce((s, p) => s + Number(p.openingStock || 0), 0)), backgroundColor: '#2563EB', borderRadius: 6 }],
  };

  const opts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, usePointStyle: true, font: { size: 11 } } } } };

  return (
    <div className="page-container">
      <PageHeader title="Analytics" breadcrumb={[{ label: 'Analytics' }]} subtitle="Cross-module trends and performance analytics" />
      <div className={dashboardStyles.grid2}>
        <Card>
          <CardHeader title="Customer Growth Trend" />
          <div style={{ height: 280, padding: '18px 6px' }}><Line data={growth} options={{ ...opts, scales: { y: { grid: { color: '#F1F5F9' } }, x: { grid: { display: false } } } }} /></div>
        </Card>
        <Card>
          <CardHeader title="Invoice Status Split" />
          <div style={{ height: 280, padding: '18px 6px' }}><Doughnut data={statusSplit} options={opts} /></div>
        </Card>
      </div>
      <Card>
        <CardHeader title="Stock Distribution by Category" />
        <div style={{ height: 280, padding: '18px 6px' }}><Bar data={stockByCategory} options={{ ...opts, plugins: { legend: { display: false } }, scales: { y: { grid: { color: '#F1F5F9' } }, x: { grid: { display: false } } } }} /></div>
      </Card>
    </div>
  );
}
