import React, { useCallback, useEffect, useState } from 'react';
import { COOKIE_PRODUCTS, formatIdr } from '../data/cookieData';
import { useTin } from '../context/tinStore';

export const CookieTinModal: React.FC = () => {
  const {
    isModalOpen,
    setModalOpen,
    countsById,
    totalCount,
    subtotalIdr,
    addCookie,
    decrementCookie,
    clearTin,
  } = useTin();

  const [copied, setCopied] = useState(false);

  const closeModal = useCallback(() => {
    setCopied(false);
    setModalOpen(false);
  }, [setModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isModalOpen, closeModal]);

  if (!isModalOpen) return null;

  const activeCookies = COOKIE_PRODUCTS.filter((c) => countsById[c.id] > 0);

  const handleCopy = async () => {
    if (activeCookies.length === 0) return;
    const lines = activeCookies.map(
      (c) =>
        `${countsById[c.id]}x ${c.name} (${formatIdr(c.priceIdr * countsById[c.id])})`
    );
    const summary = [
      'Krokant Cookie House — Matte Teal Tin Pre-Order',
      ...lines,
      `Subtotal (${totalCount} cookies): ${formatIdr(subtotalIdr)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="ot-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div
        className="ot-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tin-dialog-title"
      >
        <div className="ot-modal-head">
          <div>
            <p className="ot-modal-eyebrow">MATTE TEAL KEEPSAKE TIN</p>
            <h2 id="tin-dialog-title" className="ot-modal-title">
              Your cookie tin
            </h2>
            <p className="ot-modal-sub">
              {totalCount === 0
                ? 'No cookies packed yet'
                : `${totalCount} ${totalCount === 1 ? 'cookie' : 'cookies'} packed warm`}
            </p>
          </div>

          <button
            type="button"
            className="ot-modal-close"
            aria-label="Close tin dialog"
            onClick={closeModal}
          >
            ×
          </button>
        </div>

        <div className="ot-modal-body">
          {activeCookies.length === 0 ? (
            <p className="ot-modal-empty">
              Your matte teal tin is empty. Pick a cookie from the shelf to
              watch it drop in.
            </p>
          ) : (
            activeCookies.map((cookie) => {
              const qty = countsById[cookie.id];
              return (
                <div key={cookie.id} className="ot-modal-row">
                  <div className="ot-modal-thumb">
                    <img src={cookie.image} alt="" />
                  </div>
                  <div className="ot-modal-info">
                    <p className="ot-modal-name">{cookie.name}</p>
                    <p className="ot-modal-unit">
                      {formatIdr(cookie.priceIdr * qty)}
                    </p>
                  </div>
                  <div className="ot-stepper">
                    <button
                      type="button"
                      className="ot-step-btn"
                      aria-label={`Remove one ${cookie.name}`}
                      onClick={() => decrementCookie(cookie.id)}
                    >
                      −
                    </button>
                    <span className="ot-step-qty">{qty}</span>
                    <button
                      type="button"
                      className="ot-step-btn"
                      aria-label={`Add one ${cookie.name}`}
                      onClick={() => addCookie(cookie.id)}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="ot-modal-foot">
          <div className="ot-subtotal-row">
            <span className="ot-modal-sub">
              Subtotal · {totalCount} {totalCount === 1 ? 'cookie' : 'cookies'}
            </span>
            <span className="ot-subtotal-val">{formatIdr(subtotalIdr)}</span>
          </div>

          <button
            type="button"
            className="ot-copy-btn"
            disabled={activeCookies.length === 0}
            onClick={handleCopy}
          >
            {copied ? 'Tin order copied' : 'Copy tin order'}
          </button>

          <p className="ot-disclaimer">
            Pre-order summary copies to your clipboard without charging payment.
          </p>

          <div className="ot-modal-actions">
            <button
              type="button"
              className="ot-continue-btn"
              onClick={closeModal}
            >
              Keep picking cookies
            </button>
            {totalCount > 0 && (
              <button
                type="button"
                className="ot-clear-btn"
                onClick={clearTin}
              >
                Clear tin
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
