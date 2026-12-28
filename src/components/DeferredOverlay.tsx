import React, { Component, Suspense } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface DeferredOverlayProps {
  active: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

function OverlayStatus({ failed, onClose }: { failed?: boolean; onClose: () => void }) {
  const { locale } = useLanguage();
  const isVi = locale === 'vi';
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#26060d]/75 p-6">
      <div role={failed ? 'alert' : 'status'} className="bg-paper text-ink p-6 border border-ink">
        <p>{failed ? (isVi ? 'Không tải được nội dung. Vui lòng thử lại.' : 'Unable to load this content. Please try again.') : (isVi ? 'Đang tải…' : 'Loading…')}</p>
        <div className="mt-4 flex gap-4">
          {failed && <button className="underline" onClick={() => window.location.reload()}>{isVi ? 'Tải lại trang' : 'Reload page'}</button>}
          <button className="underline" onClick={onClose}>{isVi ? 'Đóng' : 'Close'}</button>
        </div>
      </div>
    </div>
  );
}

class OverlayBoundary extends Component<DeferredOverlayProps, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return this.props.active ? <OverlayStatus failed onClose={this.props.onClose} /> : null;
    return this.props.children;
  }
}

// Keep loaded overlays mounted with null props so their existing exit animation runs.
export function DeferredOverlay({ active, onClose, children }: DeferredOverlayProps) {
  return (
    <OverlayBoundary active={active} onClose={onClose}>
      <Suspense fallback={active ? <OverlayStatus onClose={onClose} /> : null}>
        {children}
      </Suspense>
    </OverlayBoundary>
  );
}
