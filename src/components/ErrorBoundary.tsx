import { Component, type ErrorInfo, type ReactNode } from "react";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("App render error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-muted px-6">
          <div className="max-w-md text-center">
            <h1 className="mb-3 text-2xl font-semibold text-foreground">页面发生错误</h1>
            <p className="text-muted-foreground">
              请刷新页面重试；如果问题持续存在，请稍后再访问。
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
