import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { MdAdd, MdDeleteOutline } from 'react-icons/md';
import PageHeader from '../../layouts/MainLayout/PageHeader';
import DataTable from '../../components/ui/DataTable/DataTable';
import Modal, { ModalFooter, ConfirmModal } from '../../components/ui/Modal/Modal';
import Input from '../../components/ui/Input/Input';
import Select from '../../components/ui/Select/Select';
import Button from '../../components/ui/Button/Button';
import { transactionConfigs } from '../../constants/transactionConfigs';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/helpers';
import { uid } from '../../utils/helpers';

function computeTotal(items = []) {
  return items.reduce((sum, it) => {
    const base = (Number(it.qty) || 0) * (Number(it.rate) || 0);
    return sum + base + base * ((Number(it.tax) || 0) / 100);
  }, 0);
}

export default function TransactionModulePage() {
  const { module } = useParams();
  const config = transactionConfigs[module];
  const { list, create, update, remove } = useData();
  const toast = useToast();
  const products = list('product');
  const customers = list('customer');
  const suppliers = list('supplier');

  const [modalMode, setModalMode] = useState(null);
  const [activeRecord, setActiveRecord] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [items, setItems] = useState([]);
  const [saving, setSaving] = useState(false);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (modalMode === 'edit' && activeRecord) {
      reset(activeRecord);
      setItems(activeRecord.items || []);
    } else if (modalMode === 'add') {
      reset({ number: `${config?.numberPrefix}-${Math.floor(1000 + Math.random() * 9000)}`, date: new Date().toISOString().slice(0, 10) });
      setItems(config?.type !== 'payment' ? [{ id: uid(), product: '', qty: 1, rate: 0, tax: 18 }] : []);
    }
  }, [modalMode, activeRecord]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!config) {
    return (
      <div className="page-container">
        <PageHeader title="Module Not Found" />
        <p style={{ color: 'var(--text-secondary)' }}>No transaction module configured for "{module}".</p>
      </div>
    );
  }

  const rows = list(module).map((r) => ({ ...r, total: r.type === 'payment' ? r.amount : computeTotal(r.items) }));
  const partyOptions = config.partyType === 'customer' ? customers.map((c) => c.name) : config.partyType === 'supplier' ? suppliers.map((s) => s.name) : [];

  const columns = config.type === 'payment'
    ? [
        { key: 'number', label: 'No.', sortable: true },
        { key: 'party', label: config.partyLabel, sortable: true },
        { key: 'date', label: 'Date', type: 'date', sortable: true },
        { key: 'mode', label: 'Mode' },
        { key: 'amount', label: 'Amount', type: 'currency', sortable: true },
        { key: 'status', label: 'Status', type: 'status' },
      ]
    : config.type === 'stock'
    ? [
        { key: 'number', label: 'No.', sortable: true },
        { key: 'date', label: 'Date', type: 'date', sortable: true },
        { key: 'fromWarehouse', label: 'From' },
        { key: 'toWarehouse', label: 'To' },
        { key: 'status', label: 'Status', type: 'status' },
      ]
    : [
        { key: 'number', label: 'No.', sortable: true },
        { key: 'party', label: config.partyLabel, sortable: true },
        { key: 'date', label: 'Date', type: 'date', sortable: true },
        { key: 'total', label: 'Amount', type: 'currency', sortable: true },
        { key: 'status', label: 'Status', type: 'status' },
      ];

  function openAdd() { setActiveRecord(null); setModalMode('add'); }
  function openEdit(row) { setActiveRecord(row); setModalMode('edit'); }
  function openView(row) { setActiveRecord(row); setModalMode('view'); }
  function closeModal() { setModalMode(null); setActiveRecord(null); setItems([]); reset({}); }

  function addLine() { setItems((prev) => [...prev, { id: uid(), product: '', qty: 1, rate: 0, tax: 18 }]); }
  function removeLine(id) { setItems((prev) => prev.filter((it) => it.id !== id)); }
  function updateLine(id, patch) {
    setItems((prev) => prev.map((it) => {
      if (it.id !== id) return it;
      const next = { ...it, ...patch };
      if (patch.product) {
        const p = products.find((pr) => pr.name === patch.product);
        if (p) { next.rate = p.salePrice; next.tax = p.taxPercent; }
      }
      return next;
    }));
  }

  function onSubmit(data) {
    setSaving(true);
    const payload = { ...data };
    if (config.type !== 'payment') payload.items = items;
    setTimeout(() => {
      if (modalMode === 'add') {
        create(module, payload);
        toast.success(`${config.title} created successfully`);
      } else {
        update(module, activeRecord.id, payload);
        toast.success(`${config.title} updated successfully`);
      }
      setSaving(false);
      closeModal();
    }, 400);
  }

  function confirmDelete() {
    remove(module, deleteTarget.id);
    toast.success(`${config.title} deleted`);
    setDeleteTarget(null);
  }

  const total = computeTotal(items);

  return (
    <div className="page-container">
      <PageHeader
        title={config.plural}
        breadcrumb={[{ label: 'Transactions' }, { label: config.plural }]}
        subtitle={`Create and manage ${config.plural.toLowerCase()}`}
      />

      <DataTable
        title={config.plural}
        data={rows}
        columns={columns}
        onAdd={openAdd}
        addLabel={`New ${config.title}`}
        onEdit={openEdit}
        onView={openView}
        onDelete={setDeleteTarget}
        onBulkDelete={(ids) => { ids.forEach((id) => remove(module, id)); toast.success(`${ids.length} record(s) deleted`); }}
      />

      <Modal
        open={modalMode === 'add' || modalMode === 'edit'}
        onClose={closeModal}
        title={modalMode === 'add' ? `New ${config.title}` : `Edit ${config.title}`}
        size="lg"
        footer={<ModalFooter onCancel={closeModal} onConfirm={handleSubmit(onSubmit)} confirmLabel="Save" loading={saving} />}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px' }}>
            <Input label={`${config.title} No.`} required {...register('number', { required: true })} disabled={modalMode === 'edit'} />
            {config.type !== 'stock' ? (
              config.partyType === 'text' ? (
                <Input label={config.partyLabel} required {...register('party', { required: true })} />
              ) : (
                <Select label={config.partyLabel} required options={partyOptions} {...register('party', { required: true })} />
              )
            ) : (
              <>
                <Select label="From Warehouse" options={list('warehouse').map((w) => w.name)} {...register('fromWarehouse')} />
                <Select label="To Warehouse" options={list('warehouse').map((w) => w.name)} {...register('toWarehouse')} />
              </>
            )}
            <Input label="Date" type="date" required {...register('date', { required: true })} />
            {config.type === 'document' && <Input label="Due Date" type="date" {...register('dueDate')} />}
            {config.type === 'payment' && (
              <>
                <Select label="Payment Mode" options={list('paymentMode').map((p) => p.name)} {...register('mode')} />
                <Input label="Amount (₹)" type="number" required {...register('amount', { required: true })} />
              </>
            )}
            <Select label="Status" options={config.statusOptions} {...register('status')} />
          </div>

          {config.type !== 'payment' && (
            <div style={{ marginTop: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 700 }}>Line Items</span>
                <Button variant="outline" size="sm" icon={MdAdd} type="button" onClick={addLine}>Add Item</Button>
              </div>
              <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--fs-xs)' }}>
                  <thead style={{ background: 'var(--bg)' }}>
                    <tr>
                      <th style={thStyle}>Product</th>
                      <th style={thStyle}>Qty</th>
                      {config.type === 'document' && <th style={thStyle}>Rate</th>}
                      {config.type === 'document' && <th style={thStyle}>Tax %</th>}
                      {config.type === 'document' && <th style={thStyle}>Amount</th>}
                      <th style={{ ...thStyle, width: 36 }} />
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((it) => (
                      <tr key={it.id}>
                        <td style={tdStyle}>
                          <select value={it.product} onChange={(e) => updateLine(it.id, { product: e.target.value })} style={selectStyle}>
                            <option value="">Select product</option>
                            {products.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
                          </select>
                        </td>
                        <td style={tdStyle}><input type="number" min={0} value={it.qty} onChange={(e) => updateLine(it.id, { qty: e.target.value })} style={inputStyle} /></td>
                        {config.type === 'document' && <td style={tdStyle}><input type="number" min={0} value={it.rate} onChange={(e) => updateLine(it.id, { rate: e.target.value })} style={inputStyle} /></td>}
                        {config.type === 'document' && <td style={tdStyle}><input type="number" min={0} value={it.tax} onChange={(e) => updateLine(it.id, { tax: e.target.value })} style={inputStyle} /></td>}
                        {config.type === 'document' && <td style={tdStyle}>{formatCurrency((it.qty * it.rate) * (1 + it.tax / 100))}</td>}
                        <td style={tdStyle}><button type="button" onClick={() => removeLine(it.id)} style={{ background: 'none', border: 'none', color: 'var(--danger)', display: 'flex' }}><MdDeleteOutline size={17} /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {config.type === 'document' && (
                <div style={{ textAlign: 'right', marginTop: 10, fontSize: 'var(--fs-base)', fontWeight: 700 }}>
                  Grand Total: <span style={{ color: 'var(--primary)' }}>{formatCurrency(total)}</span>
                </div>
              )}
            </div>
          )}
        </form>
      </Modal>

      <Modal open={modalMode === 'view'} onClose={closeModal} title={`${config.title} — ${activeRecord?.number}`} size="lg">
        {activeRecord && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 18 }}>
              {config.type !== 'stock' && <ViewField label={config.partyLabel} value={activeRecord.party} />}
              <ViewField label="Date" value={activeRecord.date} />
              {config.type === 'payment' && <ViewField label="Amount" value={formatCurrency(activeRecord.amount)} />}
              <ViewField label="Status" value={activeRecord.status} />
            </div>
            {config.type !== 'payment' && activeRecord.items?.length > 0 && (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--fs-xs)', border: '1px solid var(--border)' }}>
                <thead style={{ background: 'var(--bg)' }}>
                  <tr><th style={thStyle}>Product</th><th style={thStyle}>Qty</th><th style={thStyle}>Rate</th><th style={thStyle}>Amount</th></tr>
                </thead>
                <tbody>
                  {activeRecord.items.map((it) => (
                    <tr key={it.id}>
                      <td style={tdStyle}>{it.product}</td>
                      <td style={tdStyle}>{it.qty}</td>
                      <td style={tdStyle}>{formatCurrency(it.rate)}</td>
                      <td style={tdStyle}>{formatCurrency((it.qty * it.rate) * (1 + (it.tax || 0) / 100))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </Modal>

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title={`Delete ${config.title}?`}
        message={`This will permanently delete "${deleteTarget?.number}". This action cannot be undone.`}
      />
    </div>
  );
}

function ViewField({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 'var(--fs-sm)' }}>{value || '-'}</div>
    </div>
  );
}

const thStyle = { textAlign: 'left', padding: '8px 10px', fontWeight: 700, color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)' };
const tdStyle = { padding: '6px 10px', borderBottom: '1px solid var(--border)' };
const inputStyle = { width: '100%', border: '1px solid var(--border)', borderRadius: 6, padding: '6px 8px', fontSize: 'var(--fs-xs)' };
const selectStyle = { ...inputStyle };
