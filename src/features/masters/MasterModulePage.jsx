import { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import PageHeader from '../../layouts/MainLayout/PageHeader';
import DataTable from '../../components/ui/DataTable/DataTable';
import Modal, { ModalFooter, ConfirmModal } from '../../components/ui/Modal/Modal';
import Input from '../../components/ui/Input/Input';
import Select from '../../components/ui/Select/Select';
import Textarea from '../../components/ui/Textarea/Textarea';
import { masterConfigs } from '../../constants/masterConfigs';
import { extraConfigs } from '../../constants/extraConfigs';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { buildValidation } from '../../utils/validators';

const ALL_CONFIGS = { ...masterConfigs, ...extraConfigs };

export default function MasterModulePage() {
  const { module } = useParams();
  const location = useLocation();
  const section = location.pathname.split('/')[1]; // masters | crm | hr
  const sectionLabel = section === 'crm' ? 'CRM' : section === 'hr' ? 'HR' : 'Masters';
  const config = ALL_CONFIGS[module];
  const { list, create, update, remove } = useData();
  const toast = useToast();

  const [modalMode, setModalMode] = useState(null); // 'add' | 'edit' | 'view'
  const [activeRecord, setActiveRecord] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (modalMode === 'edit' && activeRecord) reset(activeRecord);
    if (modalMode === 'add') {
      const defaults = {};
      config?.fields.forEach((f) => { if (f.default !== undefined) defaults[f.name] = f.default; });
      reset(defaults);
    }
  }, [modalMode, activeRecord]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!config) {
    return (
      <div className="page-container">
        <PageHeader title="Module Not Found" breadcrumb={[{ label: sectionLabel, path: '/masters/country' }, { label: 'Unknown' }]} />
        <p style={{ color: 'var(--text-secondary)' }}>No master module configured for "{module}".</p>
      </div>
    );
  }

  const rows = list(module);

  function openAdd() { setActiveRecord(null); setModalMode('add'); }
  function openEdit(row) { setActiveRecord(row); setModalMode('edit'); }
  function openView(row) { setActiveRecord(row); setModalMode('view'); }
  function closeModal() { setModalMode(null); setActiveRecord(null); reset({}); }

  function onSubmit(data) {
    setSaving(true);
    setTimeout(() => {
      if (modalMode === 'add') {
        create(module, data);
        toast.success(`${config.title} created successfully`);
      } else if (modalMode === 'edit') {
        update(module, activeRecord.id, data);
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

  function renderField(field) {
    const validation = buildValidation(field);
    const commonProps = {
      key: field.name,
      label: field.label,
      required: field.required,
      error: errors[field.name]?.message,
      disabled: modalMode === 'view',
      style: field.colSpan === 2 ? { gridColumn: 'span 2' } : undefined,
      ...register(field.name, validation),
    };
    if (field.type === 'select') return <Select {...commonProps} options={field.options} />;
    if (field.type === 'textarea') return <Textarea {...commonProps} />;
    return <Input {...commonProps} type={field.type === 'email' ? 'email' : field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'} />;
  }

  return (
    <div className="page-container">
      <PageHeader
        title={config.plural}
        breadcrumb={[{ label: sectionLabel, path: '/masters/country' }, { label: config.plural }]}
        subtitle={`Manage your ${config.plural.toLowerCase()} master records`}
      />

      <DataTable
        title={config.plural}
        data={rows}
        columns={config.columns}
        onAdd={openAdd}
        addLabel={`Add ${config.title}`}
        onEdit={openEdit}
        onView={openView}
        onDelete={setDeleteTarget}
        onBulkDelete={(ids) => { ids.forEach((id) => remove(module, id)); toast.success(`${ids.length} record(s) deleted`); }}
      />

      <Modal
        open={modalMode === 'add' || modalMode === 'edit'}
        onClose={closeModal}
        title={modalMode === 'add' ? `Add ${config.title}` : `Edit ${config.title}`}
        size="md"
        footer={<ModalFooter onCancel={closeModal} onConfirm={handleSubmit(onSubmit)} confirmLabel="Save" loading={saving} />}
      >
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 14px' }}>
          {config.fields.map(renderField)}
        </form>
      </Modal>

      <Modal open={modalMode === 'view'} onClose={closeModal} title={`${config.title} Details`} size="md">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 20px' }}>
          {config.fields.map((f) => (
            <div key={f.name}>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: 4 }}>{f.label}</div>
              <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text)' }}>{activeRecord?.[f.name] || '-'}</div>
            </div>
          ))}
        </div>
      </Modal>

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title={`Delete ${config.title}?`}
        message={`This will permanently delete "${deleteTarget?.name}". This action cannot be undone.`}
      />
    </div>
  );
}
