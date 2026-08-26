import React, { Component, ReactNode, ErrorInfo } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export function PageLoading() {
  return (
    <main
      className="min-h-[72vh] px-6 py-16 md:px-16"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="mx-auto max-w-[1536px] animate-pulse">
        <div className="h-3 w-32 rounded-full bg-[#ffde00]/30" />
        <div className="mt-6 h-16 max-w-2xl rounded-2xl bg-white/[0.07] md:h-24" />
        <div className="mt-4 h-4 max-w-lg rounded-full bg-white/[0.05]" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div key={item}>
              <div className="aspect-[4/5] rounded-[26px] bg-white/[0.06]" />
              <div className="mt-4 h-5 w-2/3 rounded-full bg-white/[0.06]" />
              <div className="mt-3 h-3 w-1/2 rounded-full bg-white/[0.04]" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading the Zetta Street experience</span>
    </main>
  );
}

interface ErrorBoundaryState {
  failed: boolean;
}

export class SiteErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Zetta Street render error", error, info);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <main className="grid min-h-screen place-items-center bg-[#080808] px-6 text-center text-white">
        <div className="max-w-lg">
          <AlertTriangle className="mx-auto h-10 w-10 text-[#ffde00]" />
          <p className="mt-6 font-mono-code text-[10px] uppercase tracking-[.24em] text-[#ffde00]">
            The signal dropped
          </p>
          <h1 className="mt-3 font-syne text-5xl font-black uppercase leading-[.9]">
            This page lost its connection
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-white/50">
            Your bag and saved pieces remain on this device. Reload the
            experience to reconnect with the archive.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#ffde00] px-6 py-4 font-mono-code text-xs font-bold uppercase text-black"
          >
            <RotateCcw className="h-4 w-4" /> Reload experience
          </button>
        </div>
      </main>
    );
  }
}
