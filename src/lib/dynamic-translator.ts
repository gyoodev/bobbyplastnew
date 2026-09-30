"use client";

import React, { useEffect, useState, useCallback, useRef } from 'react';
import type { Language } from './types';

// Persistent storage key
const STORAGE_PREFIX = 'bobbyplast_dt_cache_';

// Client-side in-memory translation cache: Map<`${targetLang}:${sourceText}`, translatedText>
const memoryCache = new Map<string, string>();
const listeners = new Set<() => void>();
const inFlightSet = new Set<string>();

function notifyListeners() {
  listeners.forEach((listener) => {
    try {
      listener();
    } catch (err) {
      console.error('Translation listener error:', err);
    }
  });
}

function getCacheKey(text: string, targetLang: string): string {
  return `${targetLang.toUpperCase()}:::${text.trim()}`;
}

// Load cache from localStorage on client boot for all supported languages
if (typeof window !== 'undefined') {
  try {
    ['EN', 'NL'].forEach((lang) => {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${lang}`);
      if (raw) {
        const parsed: Record<string, string> = JSON.parse(raw);
        Object.entries(parsed).forEach(([k, v]) => {
          memoryCache.set(k, v);
        });
      }
    });
  } catch (err) {
    console.warn('Failed to parse translation cache from localStorage', err);
  }
}

function persistCache(targetLang: string) {
  if (typeof window === 'undefined') return;
  try {
    const toSave: Record<string, string> = {};
    const prefix = `${targetLang.toUpperCase()}:::`;
    memoryCache.forEach((value, key) => {
      if (key.startsWith(prefix)) {
        toSave[key] = value;
      }
    });
    localStorage.setItem(`${STORAGE_PREFIX}${targetLang.toUpperCase()}`, JSON.stringify(toSave));
  } catch (err) {
    console.warn('Failed to persist translation cache to localStorage', err);
  }
}

// Micro-batching queue
interface QueuedItem {
  text: string;
  targetLang: string;
  resolve: (val: string) => void;
  reject: (err: any) => void;
}

let queue: QueuedItem[] = [];
let batchTimer: any = null;
let activeRequestsCount = 0;

function flushQueue() {
  if (queue.length === 0) return;

  const currentBatch = [...queue];
  queue = [];
  batchTimer = null;

  // Group by target language
  const byLang: Record<string, QueuedItem[]> = {};
  currentBatch.forEach((item) => {
    if (!byLang[item.targetLang]) byLang[item.targetLang] = [];
    byLang[item.targetLang].push(item);
  });

  Object.entries(byLang).forEach(async ([lang, items]) => {
    activeRequestsCount++;
    notifyListeners();

    // Unique texts only for the network call
    const uniqueTexts = Array.from(new Set(items.map((i) => i.text.trim()))).filter(Boolean);

    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          texts: uniqueTexts,
          targetLang: lang,
          sourceLang: 'BG',
        }),
      });

      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      const translations: string[] = data.translations || [];

      // Store in memory cache
      uniqueTexts.forEach((text, idx) => {
        const translated = translations[idx] || text;
        const key = getCacheKey(text, lang);
        memoryCache.set(key, translated);
      });

      persistCache(lang);

      // Resolve items
      items.forEach((item) => {
        const key = getCacheKey(item.text, lang);
        const result = memoryCache.get(key) || item.text;
        item.resolve(result);
      });
    } catch (error) {
      console.warn('Real-time translation error, fallback to original text:', error);
      items.forEach((item) => item.resolve(item.text));
    } finally {
      uniqueTexts.forEach((text) => {
        inFlightSet.delete(getCacheKey(text, lang));
      });
      activeRequestsCount--;
      notifyListeners();
    }
  });
}

/**
 * Request dynamic translation of a single string.
 * Resolves with translated string from memory/localStorage, or fetches via MyMemory API.
 */
export function translateDynamic(text: string, targetLang: string = 'EN'): Promise<string> {
  const trimmed = (text || '').trim();
  if (!trimmed || targetLang.toUpperCase() === 'BG') {
    return Promise.resolve(text);
  }

  const key = getCacheKey(trimmed, targetLang);
  if (memoryCache.has(key)) {
    return Promise.resolve(memoryCache.get(key)!);
  }

  if (inFlightSet.has(key)) {
    return Promise.resolve(text);
  }

  inFlightSet.add(key);

  return new Promise<string>((resolve, reject) => {
    queue.push({
      text: trimmed,
      targetLang,
      resolve,
      reject,
    });

    if (!batchTimer) {
      batchTimer = setTimeout(flushQueue, 25);
    }
  });
}

/**
 * Request dynamic translation of an array of strings in a single batch.
 */
export async function translateDynamicBatch(
  texts: string[],
  targetLang: string = 'EN'
): Promise<string[]> {
  if (targetLang.toUpperCase() === 'BG' || texts.length === 0) {
    return texts;
  }
  return Promise.all(texts.map((t) => translateDynamic(t, targetLang)));
}

/**
 * Synchronous cache lookup for instant renders
 */
export function getCachedTranslation(text: string, targetLang: string = 'EN'): string | null {
  const trimmed = (text || '').trim();
  if (!trimmed || targetLang.toUpperCase() === 'BG') {
    return text;
  }
  const key = getCacheKey(trimmed, targetLang);
  return memoryCache.get(key) || null;
}

/**
 * Universal dynamic translation hook for components.
 * Returns synchronous translation helper `t(text)` that updates reactively
 * when real-time translation finishes.
 */
export function useDynamicTranslation(currentLang: Language = 'BG') {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handleUpdate = () => setTick((v) => v + 1);
    listeners.add(handleUpdate);
    return () => {
      listeners.delete(handleUpdate);
    };
  }, []);

  const t = useCallback(
    (text: string): string => {
      if (!text || currentLang === 'BG') return text;

      const trimmed = text.trim();
      const cached = getCachedTranslation(trimmed, currentLang);
      if (cached !== null) {
        return cached;
      }

      // If not yet cached and not in flight, trigger background translation
      const reqKey = `${currentLang.toUpperCase()}:::${trimmed}`;
      if (!inFlightSet.has(reqKey)) {
        translateDynamic(trimmed, currentLang);
      }

      // Return original while real-time translation is in-flight
      return text;
    },
    [currentLang]
  );

  return {
    t,
    translate: (text: string) => translateDynamic(text, currentLang),
    translateBatch: (texts: string[]) => translateDynamicBatch(texts, currentLang),
    isTranslating: activeRequestsCount > 0,
  };
}

/**
 * Lightweight dynamic translation text component.
 * Usage: <T>Български текст</T>
 */
export function T({
  children,
  lang = 'EN',
  fallback,
}: {
  children: string;
  lang?: Language;
  fallback?: React.ReactNode;
}) {
  const { t } = useDynamicTranslation(lang);
  return React.createElement(React.Fragment, null, t(children) || fallback || children);
}
