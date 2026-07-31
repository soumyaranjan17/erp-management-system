import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { Loader } from '../../components/ui/Loader/Loader';
import ErrorBoundary from '../../components/ErrorBoundary';
import styles from './MainLayout.module.css';

export default function MainLayout() {
  return (
    <div className={styles.shell}>
      <Navbar />
      <div className={styles.body}>
        <Sidebar />
        <main className={styles.content}>
          <ErrorBoundary>
            <Suspense fallback={<Loader label="Loading module..." size={32} />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
