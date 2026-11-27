import { createContext, useContext } from 'react';
import type { CookieId, CookieProduct } from '../data/cookieData';

export interface TinItemInstance {
  uid: string;
  cookieId: CookieId;
}

export interface AddCookieOptions {
  showToast?: boolean;
  customToastLabel?: string;
}

export interface TinContextValue {
  instances: TinItemInstance[];
  countsById: Record<CookieId, number>;
  totalCount: number;
  subtotalIdr: number;
  isModalOpen: boolean;
  setModalOpen: (open: boolean) => void;
  addCookie: (cookieId: CookieId, options?: AddCookieOptions) => string;
  decrementCookie: (cookieId: CookieId) => void;
  clearTin: () => void;
  toastMessage: string | null;
  isToastVisible: boolean;
  badgePulseKey: number;
  hiddenLandingUids: string[];
  hideLandingUid: (uid: string) => void;
  revealLandingUid: (uid: string) => void;
  getCookieById: (id: CookieId) => CookieProduct;
}

export const TinContext = createContext<TinContextValue | null>(null);

export function useTin(): TinContextValue {
  const ctx = useContext(TinContext);
  if (!ctx) {
    throw new Error('useTin must be used inside a TinProvider');
  }
  return ctx;
}
