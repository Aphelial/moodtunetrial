import { useEffect } from 'react';
export type ToastType = 'success' | 'info' | 'error';
interface ToastProps { message: string; type: ToastType; onClose: () => void; }
const COLORS: Record<ToastType, string> = { success: 'var(--accent-gold)', info: 'var(--accent-purple)', error: 'var(--accent-pink)' };
export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => { const t = setTimeout(onClose, 2500); return () => clearTimeout(t); }, [message, onClose]);
  return (
    <div style={{ position:'fixed', top:80, left:'50%', transform:'translateX(-50%)', background:'var(--surface)', border:`1px solid ${COLORS[type]}`, color:'var(--text)', padding:'12px 24px', fontSize:'0.75rem', fontFamily:"'DM Mono',monospace", letterSpacing:'0.05em', zIndex:10000, whiteSpace:'nowrap', boxShadow:`0 0 20px ${COLORS[type]}55`, borderRadius:2 }}>
      {message}
    </div>
  );
}
