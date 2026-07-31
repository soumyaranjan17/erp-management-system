import { useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { MdSave } from 'react-icons/md';
import PageHeader from '../../layouts/MainLayout/PageHeader';
import Card, { CardHeader } from '../../components/ui/Card/Card';
import Tabs from '../../components/ui/Tabs/Tabs';
import Input from '../../components/ui/Input/Input';
import Select from '../../components/ui/Select/Select';
import Textarea from '../../components/ui/Textarea/Textarea';
import Button from '../../components/ui/Button/Button';
import { Switch } from '../../components/ui/Checkbox/Checkbox';
import Avatar from '../../components/ui/Avatar/Avatar';
import DataTable from '../../components/ui/DataTable/DataTable';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useData } from '../../context/DataContext';
import { rules } from '../../utils/validators';
import styles from './Settings.module.css';

export default function SettingsPage() {
  const location = useLocation();
  const key = location.pathname.split('/').pop();
  const titleMap = { company: 'Company Settings', branch: 'Branch Settings', profile: 'Profile', users: 'Users & Roles' };

  return (
    <div className="page-container">
      <PageHeader title={titleMap[key] || 'Settings'} breadcrumb={[{ label: 'Settings', path: '/settings/company' }, { label: titleMap[key] || 'Settings' }]} />
      {key === 'company' && <CompanySettings />}
      {key === 'branch' && <BranchSettings />}
      {key === 'profile' && <ProfileSettings />}
      {key === 'users' && <UsersSettings />}
      {!['company', 'branch', 'profile', 'users'].includes(key) && <CompanySettings />}
    </div>
  );
}

function CompanySettings() {
  const { list, update, create } = useData();
  const toast = useToast();
  const company = list('company')[0];
  const { register, handleSubmit } = useForm({ defaultValues: company });

  function onSubmit(data) {
    if (company) update('company', company.id, data); else create('company', data);
    toast.success('Company settings saved');
  }

  return (
    <Card noPadding>
      <CardHeader title="Company Profile" subtitle="This information appears on invoices and official documents" />
      <form onSubmit={handleSubmit(onSubmit)} style={{ padding: 22 }}>
        <div className={styles.grid2}>
          <Input label="Company Name" required {...register('name')} />
          <Input label="GSTIN" {...register('gstin', rules.gst)} />
          <Input label="PAN" {...register('pan', rules.pan)} />
          <Input label="Email" type="email" {...register('email', rules.email)} />
          <Input label="Phone" {...register('phone', rules.phone)} />
          <Select label="Status" options={['Active', 'Inactive']} {...register('status')} />
          <Textarea label="Registered Address" className={styles.span2} {...register('address')} />
        </div>
        <div className={styles.formActions}><Button type="submit" variant="primary" icon={MdSave}>Save Changes</Button></div>
      </form>
    </Card>
  );
}

function BranchSettings() {
  const { list, create, remove } = useData();
  const toast = useToast();
  const branches = list('branch');

  return (
    <DataTable
      title="Branches"
      data={branches}
      columns={[
        { key: 'name', label: 'Branch Name', sortable: true },
        { key: 'company', label: 'Company' },
        { key: 'city', label: 'City', sortable: true },
        { key: 'phone', label: 'Phone' },
        { key: 'status', label: 'Status', type: 'status' },
      ]}
      onAdd={() => { create('branch', { name: 'New Branch', status: 'Active' }); toast.success('Branch added — edit it from Masters → Branch'); }}
      onDelete={(row) => { remove('branch', row.id); toast.success('Branch removed'); }}
    />
  );
}

function ProfileSettings() {
  const { user } = useAuth();
  const toast = useToast();
  const { register, handleSubmit } = useForm({ defaultValues: user });

  return (
    <Tabs tabs={[{ key: 'general', label: 'General' }, { key: 'security', label: 'Security' }, { key: 'notifications', label: 'Notifications' }]}>
      {(active) => (
        <>
          {active === 'general' && (
            <Card noPadding>
              <div style={{ padding: 22 }}>
                <div className={styles.profileHeader}>
                  <Avatar name={user?.name} size={64} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 'var(--fs-lg)' }}>{user?.name}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)' }}>{user?.designation}</div>
                  </div>
                </div>
                <form onSubmit={handleSubmit(() => toast.success('Profile updated'))} className={styles.grid2} style={{ marginTop: 20 }}>
                  <Input label="Full Name" {...register('name')} />
                  <Input label="Email" type="email" {...register('email')} />
                  <Input label="Role" disabled {...register('role')} />
                  <Input label="Designation" {...register('designation')} />
                  <div className={styles.span2}><Button type="submit" variant="primary" icon={MdSave}>Save Profile</Button></div>
                </form>
              </div>
            </Card>
          )}
          {active === 'security' && (
            <Card noPadding>
              <div style={{ padding: 22, display: 'grid', gap: 16, maxWidth: 420 }}>
                <Input label="Current Password" type="password" />
                <Input label="New Password" type="password" />
                <Input label="Confirm New Password" type="password" />
                <Button variant="primary" onClick={() => toast.success('Password updated')}>Update Password</Button>
              </div>
            </Card>
          )}
          {active === 'notifications' && (
            <Card noPadding>
              <div style={{ padding: 22, display: 'grid', gap: 16, maxWidth: 420 }}>
                <Switch label="Email Notifications" checked={true} onChange={() => toast.info('Preference updated')} />
                <Switch label="Low Stock Alerts" checked={true} onChange={() => toast.info('Preference updated')} />
                <Switch label="Invoice Reminders" checked={false} onChange={() => toast.info('Preference updated')} />
              </div>
            </Card>
          )}
        </>
      )}
    </Tabs>
  );
}

function UsersSettings() {
  const rows = [
    { id: '1', name: 'Aarav Sharma', email: 'admin@nexuserp.com', role: 'Administrator', status: 'Active' },
    { id: '2', name: 'Priya Nair', email: 'sales@nexuserp.com', role: 'Sales Manager', status: 'Active' },
  ];
  return (
    <DataTable
      title="Users"
      data={rows}
      columns={[
        { key: 'name', label: 'Name', sortable: true, avatar: true },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' },
        { key: 'status', label: 'Status', type: 'status' },
      ]}
    />
  );
}
