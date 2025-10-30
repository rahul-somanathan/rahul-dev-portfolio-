'use client';
export default function RebootButton() {
  return (
    <button
      onClick={() => { localStorage.removeItem('hasBooted'); window.location.href = '/boot'; }}
      className="text-xs font-mono px-3 py-1 rounded border border-white/10 bg-white/5 hover:bg-white/10"
    >
      Reboot Mission Control
    </button>
  );
}
