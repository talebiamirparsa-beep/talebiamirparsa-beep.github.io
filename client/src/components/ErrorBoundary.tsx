import { Component, type ReactNode } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
class ErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (!this.state.hasError) return this.props.children;
    const ar = window.location.pathname.startsWith("/ar");
    return (
      <div dir="rtl" className="missing-page wrap" role="alert">
        <AlertTriangle size={42} color="#c8753d" />
        <h1>
          {ar
            ? "تعذّر عرض الصفحة. يرجى المحاولة مجدداً."
            : "نمایش صفحه ممکن نشد. لطفاً دوباره تلاش کنید."}
        </h1>
        <button
          className="btn btn-copper"
          onClick={() => window.location.reload()}
        >
          {ar ? "إعادة تحميل الصفحة" : "بارگذاری دوباره صفحه"}
          <RotateCcw size={17} />
        </button>
      </div>
    );
  }
}
export default ErrorBoundary;
