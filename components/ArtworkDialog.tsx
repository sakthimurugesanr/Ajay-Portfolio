'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';

export default function ArtworkDialog({ open, label, onClose, children }: {
  open: boolean;
  label: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    const viewer = dialog.current;
    if (!open || !viewer || viewer.open) return;
    viewer.showModal();
    viewer.scrollTop = 0;
    close.current?.focus({ preventScroll: true });
  }, [open]);

  return <dialog ref={dialog} className="case-dialog" aria-labelledby={titleId}
    onClose={onClose} data-lenis-prevent>
    {open && <>
      <div className="case-toolbar">
        <div className="case-bar">
          <span className="mono" id={titleId}>{label}</span>
          <button ref={close} type="button" className="action" onClick={() => dialog.current?.close()}>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
      </div>
      <article>{children}</article>
    </>}
  </dialog>;
}
