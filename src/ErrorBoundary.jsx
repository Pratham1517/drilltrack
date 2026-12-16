import React from 'react';
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Unexpected render error' };
  }
  componentDidCatch(error, info) {
    console.error('DRILLTRACK Render Error:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#09090B] text-white flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 space-y-4">
            <h2 className="text-lg font-bold text-amber-400">DRILLTRACK Display Notice</h2>
            <p className="text-xs text-zinc-300 break-words">{this.state.errorMessage}</p>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, errorMessage: '' });
                  window.location.reload();
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 text-xs font-bold"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
