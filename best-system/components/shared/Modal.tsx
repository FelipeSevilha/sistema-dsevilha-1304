'use client';


export function Modal({ open, title, children, onClose }: { open: boolean; title: string; children: React.ReactNode; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="page-head" style={{ marginBottom: 12 }}>
          <div>
            <h3 style={{ fontSize: 22 }}>{title}</h3>
          </div>
          <button className="btn ghost" onClick={onClose}>Fechar</button>
        </div>
        {children}
      </div>
    </div>
  );
}
