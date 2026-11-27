import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { useLanguage } from './LanguageContext';
import type { ResumeId } from './resume';

export type Lens = 'ba' | 'dse' | 'aipm' | 'all';

const LENS_KEY = 'aq_lens';

interface LensContextType {
  lens: Lens;
  setLens: (lens: Lens) => void;
}

const LensContext = createContext<LensContextType | undefined>(undefined);

export function parseLensParam(value: string | null | undefined): Lens | null {
  if (value === 'ba' || value === 'dse' || value === 'aipm' || value === 'all') {
    return value;
  }
  return null;
}

/** 从 URL query (?lens=...) 或 hash query (#/path?lens=...) 读取视角参数 */
export function readLensFromUrl(): Lens | null {
  try {
    const hash = window.location.hash || '';
    const qIdx = hash.indexOf('?');
    if (qIdx >= 0) {
      const fromHash = parseLensParam(new URLSearchParams(hash.slice(qIdx + 1)).get('lens'));
      if (fromHash) return fromHash;
    }
    const fromSearch = parseLensParam(new URLSearchParams(window.location.search).get('lens'));
    if (fromSearch) return fromSearch;
  } catch {
    /* ignore */
  }
  return null;
}

function readLens(): Lens {
  const fromUrl = readLensFromUrl();
  if (fromUrl) return fromUrl;
  try {
    const v = sessionStorage.getItem(LENS_KEY);
    if (v === 'ba' || v === 'dse' || v === 'aipm' || v === 'all') return v;
  } catch {
    /* ignore */
  }
  return 'all';
}

export function LensProvider({ children }: { children: ReactNode }) {
  const [lens, setLensState] = useState<Lens>(readLens);
  const setLens = useCallback((l: Lens) => {
    setLensState(l);
    try {
      sessionStorage.setItem(LENS_KEY, l);
    } catch {
      /* ignore */
    }
    // 同步当前 URL hash 中的 lens 参数，方便直接复制当前页面链接分享
    try {
      const rawHash = window.location.hash.replace(/^#/, '');
      const [rawPath, rawQuery = ''] = rawHash.split('?');
      const path = rawPath && rawPath.startsWith('/') ? rawPath : '/';
      const params = new URLSearchParams(rawQuery);
      if (l === 'all') {
        params.delete('lens');
      } else {
        params.set('lens', l);
      }
      const qs = params.toString();
      const nextHash = `#${path}${qs ? `?${qs}` : ''}`;
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${nextHash}`);
      }
    } catch {
      /* ignore */
    }
  }, []);
  return <LensContext.Provider value={{ lens, setLens }}>{children}</LensContext.Provider>;
}

export function useLens() {
  const ctx = useContext(LensContext);
  if (!ctx) return { lens: 'all' as Lens, setLens: () => {} };
  return ctx;
}

/** 各身份推荐的简历 */
export const LENS_RESUME: Record<Lens, ResumeId> = {
  ba: 'ba',
  dse: 'dse',
  aipm: 'ai',
  all: 'ba',
};

export const LENSES: Exclude<Lens, 'all'>[] = ['ba', 'dse', 'aipm'];

/**
 * 带身份后缀的翻译：先查 `${key}.${lens}`，查不到回退到 `${key}`
 */
export function useLensT() {
  const { t, raw } = useLanguage();
  const { lens } = useLens();
  const tl = useCallback(
    (key: string) => {
      const v = raw(`${key}.${lens}`);
      return v !== undefined ? v : t(key);
    },
    [t, raw, lens],
  );
  return { tl, t, lens };
}
