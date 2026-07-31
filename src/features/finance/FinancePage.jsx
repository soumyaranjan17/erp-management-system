import { useLocation } from 'react-router-dom';
import PageHeader from '../../layouts/MainLayout/PageHeader';
import DataTable from '../../components/ui/DataTable/DataTable';
import Card, { CardHeader } from '../../components/ui/Card/Card';
import { useData } from '../../context/DataContext';
import { formatCurrency } from '../../utils/helpers';
import styles from './Finance.module.css';

function buildLedger(data) {
  const entries = [];
  data.list('salesInvoice').forEach((i) => entries.push({ id: i.id, date: i.date, particulars: `Sales Invoice ${i.number} — ${i.party}`, type: 'Credit', amount: i.total }));
  data.list('purchaseInvoice').forEach((i) => entries.push({ id: i.id, date: i.date, particulars: `Purchase Invoice ${i.number}`, type: 'Debit', amount: i.total }));
  data.list('paymentIn').forEach((p) => entries.push({ id: p.id, date: p.date, particulars: `Payment received — ${p.party}`, type: 'Credit', amount: p.amount }));
  data.list('paymentOut').forEach((p) => entries.push({ id: p.id, date: p.date, particulars: `Payment made — ${p.party}`, type: 'Debit', amount: p.amount }));
  data.list('expenses').forEach((e) => entries.push({ id: e.id, date: e.date, particulars: `Expense — ${e.party}`, type: 'Debit', amount: e.amount }));
  return entries.sort((a, b) => new Date(b.date) - new Date(a.date));
}

const ledgerColumns = [
  { key: 'date', label: 'Date', type: 'date', sortable: true },
  { key: 'particulars', label: 'Particulars', sortable: true },
  { key: 'type', label: 'Type', type: 'status' },
  { key: 'amount', label: 'Amount', type: 'currency', sortable: true },
];

export default function FinancePage() {
  const location = useLocation();
  const data = useData();
  const path = location.pathname.split('/').pop();

  const allEntries = buildLedger(data);
  const totalCredit = allEntries.filter((e) => e.type === 'Credit').reduce((s, e) => s + e.amount, 0);
  const totalDebit = allEntries.filter((e) => e.type === 'Debit').reduce((s, e) => s + e.amount, 0);

  if (path === 'profit-loss') return <ProfitLoss totalCredit={totalCredit} totalDebit={totalDebit} />;
  if (path === 'balance-sheet') return <BalanceSheet data={data} />;

  const titleMap = { ledger: 'Ledger', 'cash-book': 'Cash Book', 'bank-book': 'Bank Book', journal: 'Journal' };
  const title = titleMap[path] || 'Ledger';
  const rows = path === 'cash-book' ? allEntries.filter((e) => e.particulars.includes('Payment') || e.particulars.includes('Expense')) : allEntries;

  return (
    <div className="page-container">
      <PageHeader title={title} breadcrumb={[{ label: 'Finance', path: '/finance/ledger' }, { label: title }]} subtitle="Auto-generated from your sales, purchase and payment transactions" />
      <div className={styles.summaryRow}>
        <Card className={styles.summaryCard}><div className={styles.summaryLabel}>Total Credit</div><div className={styles.summaryValue} style={{ color: 'var(--success)' }}>{formatCurrency(totalCredit)}</div></Card>
        <Card className={styles.summaryCard}><div className={styles.summaryLabel}>Total Debit</div><div className={styles.summaryValue} style={{ color: 'var(--danger)' }}>{formatCurrency(totalDebit)}</div></Card>
        <Card className={styles.summaryCard}><div className={styles.summaryLabel}>Net Balance</div><div className={styles.summaryValue} style={{ color: 'var(--primary)' }}>{formatCurrency(totalCredit - totalDebit)}</div></Card>
      </div>
      <DataTable title={title} data={rows} columns={ledgerColumns} />
    </div>
  );
}

function ProfitLoss({ totalCredit, totalDebit }) {
  const netProfit = totalCredit - totalDebit;
  return (
    <div className="page-container">
      <PageHeader title="Profit & Loss Statement" breadcrumb={[{ label: 'Finance', path: '/finance/ledger' }, { label: 'Profit & Loss' }]} subtitle="For the current financial period" />
      <Card noPadding>
        <CardHeader title="Statement Summary" />
        <div style={{ padding: 22 }}>
          <StatementRow label="Total Revenue (Sales)" value={totalCredit} />
          <StatementRow label="Total Expenses & Purchases" value={-totalDebit} />
          <div style={{ borderTop: '2px solid var(--border)', marginTop: 10, paddingTop: 14, display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 800, fontSize: 'var(--fs-lg)' }}>Net Profit</span>
            <span style={{ fontWeight: 800, fontSize: 'var(--fs-lg)', color: netProfit >= 0 ? 'var(--success)' : 'var(--danger)' }}>{formatCurrency(netProfit)}</span>
          </div>
        </div>
      </Card>
    </div>
  );
}

function BalanceSheet({ data }) {
  const bankBalance = data.list('bank').reduce((s, b) => s + Number(b.balance || 0), 0);
  const stockValue = data.list('product').reduce((s, p) => s + Number(p.openingStock || 0) * Number(p.purchasePrice || 0), 0);
  const receivables = data.list('salesInvoice').filter((i) => i.status !== 'Paid').reduce((s, i) => s + i.total, 0);
  const payables = data.list('purchaseInvoice').filter((i) => i.status !== 'Paid').reduce((s, i) => s + i.total, 0);
  const totalAssets = bankBalance + stockValue + receivables;

  return (
    <div className="page-container">
      <PageHeader title="Balance Sheet" breadcrumb={[{ label: 'Finance', path: '/finance/ledger' }, { label: 'Balance Sheet' }]} subtitle="Snapshot of assets and liabilities" />
      <div className={styles.summaryRow} style={{ gridTemplateColumns: '1fr 1fr' }}>
        <Card noPadding>
          <CardHeader title="Assets" />
          <div style={{ padding: 22 }}>
            <StatementRow label="Bank & Cash Balance" value={bankBalance} />
            <StatementRow label="Inventory Value" value={stockValue} />
            <StatementRow label="Accounts Receivable" value={receivables} />
            <div style={{ borderTop: '2px solid var(--border)', marginTop: 10, paddingTop: 14, display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
              <span>Total Assets</span><span>{formatCurrency(totalAssets)}</span>
            </div>
          </div>
        </Card>
        <Card noPadding>
          <CardHeader title="Liabilities" />
          <div style={{ padding: 22 }}>
            <StatementRow label="Accounts Payable" value={payables} />
            <div style={{ borderTop: '2px solid var(--border)', marginTop: 10, paddingTop: 14, display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
              <span>Total Liabilities</span><span>{formatCurrency(payables)}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function StatementRow({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', fontSize: 'var(--fs-sm)' }}>
      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
      <span style={{ fontWeight: 600 }}>{formatCurrency(value)}</span>
    </div>
  );
}
