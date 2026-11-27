import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  COOKIE_PRODUCTS,
  type CookieId,
  type CookieProduct,
} from '../data/cookieData';
import {
  TinContext,
  type AddCookieOptions,
  type TinContextValue,
  type TinItemInstance,
} from './tinStore';

export const TinProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [instances, setInstances] = useState<TinItemInstance[]>([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [badgePulseKey, setBadgePulseKey] = useState(0);
  const [hiddenLandingUids, setHiddenLandingUids] = useState<string[]>([]);

  const uidCounterRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  const getCookieById = useCallback((id: CookieId): CookieProduct => {
    const found = COOKIE_PRODUCTS.find((c) => c.id === id);
    if (!found) {
      throw new Error(`Unknown cookie id: ${id}`);
    }
    return found;
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setIsToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setIsToastVisible(false);
    }, 2400);
  }, []);

  const hideLandingUid = useCallback((uid: string) => {
    setHiddenLandingUids((prev) => (prev.includes(uid) ? prev : [...prev, uid]));
  }, []);

  const revealLandingUid = useCallback((uid: string) => {
    setHiddenLandingUids((prev) => prev.filter((item) => item !== uid));
  }, []);

  const addCookie = useCallback(
    (cookieId: CookieId, options?: AddCookieOptions): string => {
      const uid = `${cookieId}-${uidCounterRef.current++}`;
      setInstances((prev) => [...prev, { uid, cookieId }]);
      setBadgePulseKey((k) => k + 1);

      if (options?.showToast) {
        const cookie = getCookieById(cookieId);
        const label = options.customToastLabel ?? cookie.name;
        showToast(`${label} snapped into your tin`);
      }

      return uid;
    },
    [getCookieById, showToast]
  );

  const decrementCookie = useCallback((cookieId: CookieId) => {
    setInstances((prev) => {
      const idx = [...prev]
        .reverse()
        .findIndex((item) => item.cookieId === cookieId);
      if (idx === -1) return prev;
      const removeAt = prev.length - 1 - idx;
      return [...prev.slice(0, removeAt), ...prev.slice(removeAt + 1)];
    });
    setBadgePulseKey((k) => k + 1);
  }, []);

  const clearTin = useCallback(() => {
    setInstances([]);
    setHiddenLandingUids([]);
    setBadgePulseKey((k) => k + 1);
  }, []);

  const countsById = useMemo(() => {
    const counts: Record<CookieId, number> = {
      'sea-salt-choc': 0,
      'uji-matcha': 0,
      'brown-butter-pecan': 0,
      'red-velvet-core': 0,
      'pistachio-kunafa': 0,
      'espresso-biscoff': 0,
    };
    for (const item of instances) {
      counts[item.cookieId] += 1;
    }
    return counts;
  }, [instances]);

  const totalCount = instances.length;

  const subtotalIdr = useMemo(() => {
    return instances.reduce(
      (sum, item) => sum + getCookieById(item.cookieId).priceIdr,
      0
    );
  }, [instances, getCookieById]);

  const value: TinContextValue = {
    instances,
    countsById,
    totalCount,
    subtotalIdr,
    isModalOpen,
    setModalOpen,
    addCookie,
    decrementCookie,
    clearTin,
    toastMessage,
    isToastVisible,
    badgePulseKey,
    hiddenLandingUids,
    hideLandingUid,
    revealLandingUid,
    getCookieById,
  };

  return <TinContext.Provider value={value}>{children}</TinContext.Provider>;
};
