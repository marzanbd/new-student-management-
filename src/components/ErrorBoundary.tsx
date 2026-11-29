import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('PolyRoutine Crash:', error, errorInfo);
  }

  handleReset = () => {
    localStorage.clear();
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-paper text-ink flex items-center justify-center p-6">
          <div className="max-w-md w-full dusk-panel p-6 space-y-4">
            <h1 className="text-xl font-display font-medium text-ink">
              Application error detected
            </h1>
            <p className="text-sm text-ink-2">
              {this.state.error?.message || 'An unexpected rendering issue occurred.'}
            </p>
            <p className="text-xs text-muted">
              Corrupted browser cache can cause this. Reset local storage to restore your polytechnic workspace cleanly.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="dusk-btn dusk-btn--primary"
              >
                Reset and reload
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="dusk-btn"
              >
                Try reloading
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
