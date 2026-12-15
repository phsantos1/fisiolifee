import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Fisio Life UI error:', error.message, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="mx-auto my-8 max-w-xl rounded-fl-lg border border-border-subtle bg-surface p-6 text-ink space-y-3"
        >
          <p className="font-display text-2xl font-semibold">
            {this.props.fallbackTitle ?? 'Não foi possível carregar este bloco visual'}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="min-h-11 rounded-full bg-turquoise px-5 py-2 text-sm font-medium text-white hover:bg-deep transition-colors"
          >
            Recarregar visualização
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
