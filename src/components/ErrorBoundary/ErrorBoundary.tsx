import { Component } from 'react';

import styles from './ErrorBoundary.module.css';

import type { ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  onReset: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by ErrorBoundary:', error, errorInfo.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    this.props.onReset();
  };

  render() {
    if (this.state.hasError) {
      return (
        <section className={styles.fallback} role="alert">
          <h2 className={styles.title}>Something went wrong</h2>
          <p className={styles.message}>We could not display the results. Please try again.</p>
          <button className={styles.button} type="button" onClick={this.handleReset}>
            Retry
          </button>
        </section>
      );
    }

    return this.props.children;
  }
}

export { ErrorBoundary };
