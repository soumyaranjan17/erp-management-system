import { Line, Bar, Doughnut } from 'react-chartjs-2';
import '../../utils/chartSetup.js';
import {
  MdAttachMoney, MdShoppingCart, MdPeople, MdInventory2, MdTrendingUp, MdReceiptLong,
  MdWarningAmber, MdAccountBalanceWallet, MdAdd, MdPointOfSale, MdPersonAdd, MdAssessment,
} from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../layouts/MainLayout/PageHeader';
import Card, { CardHeader } from '../../components/ui/Card/Card';
import { StatusBadge } from '../../components/ui/Badge/Badge';
import { ProgressBar } from '../../components/ui/Loader/Loader';
import KpiCard from './KpiCard';
import styles from './Dashboard.module.css';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency, formatDate } from '../../utils/helpers';

const MONTHS = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
const REVENUE = [420000, 468000, 512000, 489000, 561000, 604000];
const EXPENSES = [310000, 328000, 344000, 336000, 371000, 392000];

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { list } = useData();
  const products = list('product');
  const customers = list('customer');
  const invoices = list('salesInvoice');
  const employees = list('employee');

  const lowStock = products.filter((p) => Number(p.openingStock) <= Number(p.reorderLevel));
  const totalRevenue = invoices.reduce((s, i) => s + (i.total || 0), 0);
  const paidCount = invoices.filter((i) => i.status === 'Paid').length;
  const outstanding = invoices.filter((i) => i.status !== 'Paid').reduce((s, i) => s + (i.total || 0), 0);

  const kpis = [
    { icon: MdAttachMoney, label: 'Total Revenue', value: formatCurrency(totalRevenue || 604000), delta: '12.4%', color: 'success' },
    { icon: MdShoppingCart, label: 'Sales Orders', value: list('salesOrder').length || 24, delta: '8.1%', color: 'primary' },
    { icon: MdPeople, label: 'Total Customers', value: customers.length, delta: '4.6%', color: 'info' },
    { icon: MdInventory2, label: 'Products in Stock', value: products.reduce((s, p) => s + Number(p.openingStock || 0), 0), delta: '2.3%', deltaPositive: false, color: 'warning' },
    { icon: MdReceiptLong, label: 'Invoices Paid', value: paidCount || 18, delta: '6.0%', color: 'success' },
    { icon: MdAccountBalanceWallet, label: 'Outstanding Amount', value: formatCurrency(outstanding || 141364), delta: '3.2%', deltaPositive: false, color: 'danger' },
    { icon: MdTrendingUp, label: 'Purchase Orders', value: list('purchaseOrder').length || 9, delta: '5.4%', color: 'primary' },
    { icon: MdWarningAmber, label: 'Low Stock Alerts', value: lowStock.length, delta: lowStock.length ? 'Action needed' : 'All good', deltaPositive: !lowStock.length, color: 'warning' },
  ];

  const revenueChartData = {
    labels: MONTHS,
    datasets: [
      { label: 'Revenue', data: REVENUE, borderColor: '#2563EB', backgroundColor: 'rgba(37,99,235,0.08)', tension: 0.4, fill: true, pointRadius: 3 },
      { label: 'Expenses', data: EXPENSES, borderColor: '#F59E0B', backgroundColor: 'rgba(245,158,11,0.06)', tension: 0.4, fill: true, pointRadius: 3 },
    ],
  };

  const salesByCategory = {
    labels: ['Electronics', 'Office Supplies', 'Raw Materials'],
    datasets: [{ data: [46, 28, 26], backgroundColor: ['#2563EB', '#22C55E', '#F59E0B'], borderWidth: 0 }],
  };

  const profitChartData = {
    labels: MONTHS,
    datasets: [{ label: 'Profit', data: REVENUE.map((r, i) => r - EXPENSES[i]), backgroundColor: '#06B6D4', borderRadius: 6 }],
  };

  const chartOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, usePointStyle: true, font: { size: 11 } } } }, scales: { y: { grid: { color: '#F1F5F9' } }, x: { grid: { display: false } } } };
  const doughnutOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, usePointStyle: true, font: { size: 11 } } } } };

  const quickActions = [
    { label: 'New Invoice', icon: MdReceiptLong, path: '/transactions/salesInvoice' },
    { label: 'New Sale', icon: MdPointOfSale, path: '/transactions/salesOrder' },
    { label: 'Add Customer', icon: MdPersonAdd, path: '/masters/customer' },
    { label: 'View Reports', icon: MdAssessment, path: '/reports/sales' },
  ];

  const topCustomers = [...customers].sort((a, b) => (b.creditLimit || 0) - (a.creditLimit || 0)).slice(0, 5);
  const recentInvoices = [...invoices].slice(0, 5);

  return (
    <div className="page-container">
      <PageHeader title="Dashboard" breadcrumb={[{ label: 'Dashboard' }]} subtitle="Welcome back — here's what's happening across your business." />

      <div className={styles.welcomeCard}>
        <div>
          <div className={styles.welcomeTitle}>Welcome back, {user?.name?.split(' ')[0] || 'there'} 👋</div>
          <div className={styles.welcomeSub}>You have {lowStock.length} low-stock alert{lowStock.length === 1 ? '' : 's'} and {invoices.filter((i) => i.status === 'Overdue').length} overdue invoice(s) needing attention.</div>
        </div>
        <button className={styles.quickAction} style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff' }} onClick={() => navigate('/transactions/salesInvoice')}>
          <MdAdd size={20} /> Create Invoice
        </button>
      </div>

      <div className={styles.kpiGrid}>
        {kpis.map((k) => <KpiCard key={k.label} {...k} />)}
      </div>

      <div className={styles.grid2}>
        <Card>
          <CardHeader title="Revenue vs Expenses" subtitle="Last 6 months" />
          <div className={styles.chartWrap} style={{ padding: '18px 6px' }}>
            <Line data={revenueChartData} options={chartOpts} />
          </div>
        </Card>
        <Card>
          <CardHeader title="Sales by Category" />
          <div className={styles.chartWrap} style={{ padding: '18px 6px' }}>
            <Doughnut data={salesByCategory} options={doughnutOpts} />
          </div>
        </Card>
      </div>

      <div className={styles.grid2}>
        <Card>
          <CardHeader title="Monthly Profit" subtitle="Revenue minus expenses" />
          <div className={styles.chartWrap} style={{ padding: '18px 6px' }}>
            <Bar data={profitChartData} options={chartOpts} />
          </div>
        </Card>
        <Card>
          <CardHeader title="Quick Actions" />
          <div className={styles.quickActions} style={{ padding: 18 }}>
            {quickActions.map((qa) => (
              <button key={qa.label} className={styles.quickAction} onClick={() => navigate(qa.path)}>
                <span className={styles.quickActionIcon}><qa.icon size={19} /></span>
                {qa.label}
              </button>
            ))}
          </div>
        </Card>
      </div>

      <div className={styles.grid3}>
        <Card>
          <CardHeader title="Top Customers" />
          <div style={{ padding: '4px 18px 14px' }}>
            {topCustomers.length === 0 && <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)' }}>No customers yet.</p>}
            {topCustomers.map((c) => (
              <div key={c.id} className={styles.listRow}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--fs-sm)' }}>{c.name}</div>
                  <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)' }}>{c.city}</div>
                </div>
                <div style={{ fontWeight: 700, fontSize: 'var(--fs-sm)' }}>{formatCurrency(c.creditLimit || 0)}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Recent Orders" />
          <div style={{ padding: '4px 18px 14px' }}>
            {recentInvoices.length === 0 && <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)' }}>No invoices yet.</p>}
            {recentInvoices.map((inv) => (
              <div key={inv.id} className={styles.listRow}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--fs-sm)' }}>{inv.number}</div>
                  <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)' }}>{formatDate(inv.date)}</div>
                </div>
                <StatusBadge status={inv.status} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Low Stock Products" />
          <div style={{ padding: '4px 18px 14px' }}>
            {lowStock.length === 0 && <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)' }}>All products are well stocked.</p>}
            {lowStock.slice(0, 5).map((p) => (
              <div key={p.id} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--fs-sm)', marginBottom: 5 }}>
                  <span style={{ fontWeight: 600 }}>{p.name}</span>
                  <span style={{ color: 'var(--danger)', fontWeight: 700 }}>{p.openingStock} left</span>
                </div>
                <ProgressBar value={p.openingStock} max={p.reorderLevel || 10} variant="danger" />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className={styles.grid2}>
        <Card>
          <CardHeader title="Recent Activities" />
          <div style={{ padding: '4px 18px 14px' }}>
            {[
              { text: 'Invoice INV-3301 created for Kalinga Retail Pvt Ltd', time: '2 hours ago' },
              { text: 'Payment received from Deccan Mart — ₹35,840', time: '5 hours ago' },
              { text: 'Stock adjusted for A4 Copier Paper', time: '1 day ago' },
              { text: 'New employee Rohit Verma onboarded', time: '2 days ago' },
            ].map((a, i) => (
              <div key={i} className={styles.listRow}>
                <span style={{ fontSize: 'var(--fs-sm)' }}>{a.text}</span>
                <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-muted)', whiteSpace: 'nowrap', marginLeft: 12 }}>{a.time}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Team Overview" subtitle={`${employees.length} employees`} />
          <div style={{ padding: '4px 18px 14px' }}>
            {employees.slice(0, 4).map((e) => (
              <div key={e.id} className={styles.listRow}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--fs-sm)' }}>{e.name}</div>
                  <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)' }}>{e.designation}</div>
                </div>
                <StatusBadge status={e.status} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
