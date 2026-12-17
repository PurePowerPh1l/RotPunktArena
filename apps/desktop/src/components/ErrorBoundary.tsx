import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = {
  /** Shown in the fallback title, e.g. „Arena“. */
  area: string;
  /** Compact card for sheets/overlays instead of a full pane. */
  compact?: boolean;
  children: ReactNode;
};

type State = { error: Error | null };

/**
 * Render errors stay inside one area instead of unmounting the whole app
 * (React drops the entire tree on an uncaught render error → black window).
 * Data lives in Rust/SQLite, so a remount is safe; nothing is written here.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[ErrorBoundary:${this.props.area}]`, error, info.componentStack);
  }

  private retry = () => {
    this.setState({ error: null });
  };

  private copyDiagnosis = () => {
    const { error } = this.state;
    if (!error) return;
    const text = `${this.props.area}: ${error.name}: ${error.message}\n${error.stack ?? ""}`;
    void navigator.clipboard?.writeText(text).catch(() => {});
  };

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <div
        className={`error-boundary${this.props.compact ? " is-compact" : ""}`}
        role="alert"
      >
        <div className="error-boundary-text">
          <strong>Anzeigefehler: {this.props.area}</strong>
          <span>
            Deine Daten sind gespeichert. Eine laufende Serie läuft im
            Hintergrund weiter.
          </span>
          <code className="error-boundary-detail">{error.message}</code>
        </div>
        <div className="error-boundary-actions">
          <button type="button" className="secondary" onClick={this.copyDiagnosis}>
            Diagnose kopieren
          </button>
          <button type="button" className="secondary" onClick={this.retry}>
            Erneut versuchen
          </button>
          <button type="button" onClick={() => window.location.reload()}>
            Neu laden
          </button>
        </div>
      </div>
    );
  }
}
