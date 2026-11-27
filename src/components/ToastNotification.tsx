import React from 'react';
import { useTin } from '../context/tinStore';

export const ToastNotification: React.FC = () => {
  const { toastMessage, isToastVisible } = useTin();

  return (
    <div
      className={`hs-toast${isToastVisible && toastMessage ? ' on' : ''}`}
      role="status"
      aria-live="polite"
    >
      {toastMessage ?? ''}
    </div>
  );
};
