import { Component } from 'react';
import { MdErrorOutline } from 'react-icons/md';
import Button from './ui/Button/Button';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // In production this reports to an error tracking service.
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 20px', gap: 14, textAlign: 'center' }}>
          <MdErrorOutline size={44} style={{ color: 'var(--danger)' }} />
          <h3>Something went wrong</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)', maxWidth: 380 }}>
            This module hit an unexpected error. Try reloading the page — if it keeps happening, contact your system administrator.
          </p>
          <Button variant="primary" onClick={() => window.location.reload()}>Reload Page</Button>
        </div>
      );
    }
    return this.props.children;
  }
}
