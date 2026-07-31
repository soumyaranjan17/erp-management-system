import { useNavigate } from 'react-router-dom';
import { MdArrowBack } from 'react-icons/md';
import Button from '../../components/ui/Button/Button';
import styles from './NotFound.module.css';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className={styles.wrap}>
      <div className={styles.code}>404</div>
      <h2>Page not found</h2>
      <p>The page you're looking for doesn't exist or may have been moved.</p>
      <Button variant="primary" icon={MdArrowBack} onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
    </div>
  );
}
