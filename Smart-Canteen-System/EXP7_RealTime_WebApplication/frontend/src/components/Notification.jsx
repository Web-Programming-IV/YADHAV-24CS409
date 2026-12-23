function Notification({ toast, onDismiss }) {
  if (!toast) return null;

  return (
    <div className="toast-popup" role="status" aria-live="polite">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
        <strong>{toast.title}</strong>
        <button
          type="button"
          onClick={onDismiss}
          style={{ background: 'none', border: 'none', color: 'var(--white)', cursor: 'pointer', fontWeight: 'bold' }}
          aria-label="Dismiss notification"
        >
          ×
        </button>
      </div>
      <p style={{ marginTop: '4px' }}>{toast.message}</p>
    </div>
  );
}

export default Notification;
