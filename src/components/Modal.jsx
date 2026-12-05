import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

// Glass dialog used for tile details and the credits panel.
// Closes with the X button, Esc, or a click outside the panel.
export default function Modal({ open, onClose, labelledBy, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (open && !dialog.open) {
      dialog.showModal();
    }
    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // A click on the dimmed area outside the panel lands on the <dialog> itself.
  function handleClick(event) {
    if (event.target === dialogRef.current) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={handleClick}
    >
      {open && (
        <div className="modal-panel glass">
          <button type="button" className="modal-close icon-button" onClick={onClose} aria-label="Close">
            <X size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
