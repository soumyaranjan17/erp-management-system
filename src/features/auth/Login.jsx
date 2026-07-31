import { useForm } from 'react-hook-form';
import { useNavigate, useLocation } from 'react-router-dom';
import { MdMailOutline, MdLockOutline } from 'react-icons/md';
import styles from './Login.module.css';
import { useAuth, DEMO_CREDENTIALS } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/ui/Input/Input';
import { Checkbox } from '../../components/ui/Checkbox/Checkbox';
import Button from '../../components/ui/Button/Button';
import Alert from '../../components/ui/Alert/Alert';
import { rules } from '../../utils/validators';

export default function Login() {
  const { register, handleSubmit, formState: { errors }, setError } = useForm();
  const { login, loading } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  async function onSubmit(data) {
    try {
      await login(data.email, data.password);
      toast.success('Welcome back!');
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (err) {
      setError('root', { message: err.message });
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.left}>
        <div className={styles.logoRow}>
          <span className={styles.logoMark}>N</span> NexusERP
        </div>
        <div className={styles.pitch}>
          <div className={styles.pitchTitle}>Run your entire business from one place.</div>
          <p className={styles.pitchText}>
            Sales, purchases, inventory, finance, HR and CRM — unified in a single, modern
            enterprise platform built for growing teams.
          </p>
        </div>
        <div className={styles.statsRow}>
          <div className={styles.statBlock}><div className="num" style={{ fontSize: 24, fontWeight: 800 }}>20+</div><div className="label" style={{ fontSize: 12, opacity: 0.75 }}>Modules</div></div>
          <div className={styles.statBlock}><div className="num" style={{ fontSize: 24, fontWeight: 800 }}>99.9%</div><div className="label" style={{ fontSize: 12, opacity: 0.75 }}>Uptime</div></div>
          <div className={styles.statBlock}><div className="num" style={{ fontSize: 24, fontWeight: 800 }}>256-bit</div><div className="label" style={{ fontSize: 12, opacity: 0.75 }}>Encryption</div></div>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.card}>
          <div className={styles.mobileLogo}><span className={styles.logoMark} style={{ background: 'var(--primary)', color: '#fff', width: 30, height: 30, borderRadius: 8, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>N</span> NexusERP</div>
          <div className={styles.title}>Sign in to your account</div>
          <div className={styles.subtitle}>Enter your credentials to access your ERP dashboard.</div>

          {errors.root && <div style={{ marginBottom: 16 }}><Alert variant="danger">{errors.root.message}</Alert></div>}

          <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            <Input
              label="Email Address" type="email" icon={MdMailOutline} placeholder="you@company.com" required
              error={errors.email?.message}
              {...register('email', { required: 'Email is required', ...rules.email })}
            />
            <Input
              label="Password" type="password" icon={MdLockOutline} placeholder="Enter your password" required
              error={errors.password?.message}
              {...register('password', { required: 'Password is required' })}
            />
            <div className={styles.rowBetween}>
              <Checkbox label="Remember me" defaultChecked />
              <span className={styles.forgot}>Forgot password?</span>
            </div>
            <Button type="submit" variant="primary" block loading={loading}>Sign In</Button>
          </form>

          <div className={styles.demoBox}>
            <strong>Demo credentials</strong>
            {DEMO_CREDENTIALS.map((c) => (
              <div key={c.email}>{c.role}: {c.email} / {c.password}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
