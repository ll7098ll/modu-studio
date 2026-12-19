import { toast } from 'sonner';
import { create } from 'zustand';

/**
 * Keeps local saves trustworthy: tells the person when the browser refuses to
 * save, writes pending changes before the tab goes away, and asks the browser
 * not to evict the projects under storage pressure.
 */

const SAVE_TOAST_ID = 'modu-save-status';
const QUOTA_WARN_RATIO = 0.85;

/** What the save indicator in the top bar shows. */
export type SaveState = 'idle' | 'pending' | 'saved' | 'failed';

export const useSaveStatus = create<{ state: SaveState; savedAt: number | null }>(() => ({
  state: 'idle',
  savedAt: null,
}));

/** An edit is waiting for the debounced write. */
export function markSavePending(): void {
  if (useSaveStatus.getState().state !== 'pending') useSaveStatus.setState({ state: 'pending' });
}

let failureShown = false;
let persistRequested = false;
let guardsInstalled = false;

export interface StorageErrorCopy {
  title: string;
  description: string;
}

function errorName(value: unknown): string {
  return typeof value === 'object' && value !== null && 'name' in value
    ? String((value as { name: unknown }).name)
    : '';
}

/** DOMException and Dexie's wrapper (`inner`) both carry the browser's error name. */
function isQuotaError(error: unknown): boolean {
  const inner =
    typeof error === 'object' && error !== null && 'inner' in error
      ? (error as { inner: unknown }).inner
      : undefined;
  return [errorName(error), errorName(inner)].some(
    (n) => n === 'QuotaExceededError' || n === 'NS_ERROR_DOM_QUOTA_REACHED',
  );
}

/** Plain-language explanation of why a save failed. */
export function describeStorageError(error: unknown): StorageErrorCopy {
  if (isQuotaError(error)) {
    return {
      title: '저장 공간이 가득 차서 저장하지 못했어요',
      description: '쓰지 않는 프로젝트를 지우거나, 지금 작업을 파일로 내보내 두세요.',
    };
  }
  return {
    title: '이 브라우저에 저장하지 못했어요',
    description: '비공개 창이거나 저장이 막혀 있을 수 있어요. 창을 닫기 전에 파일로 내보내 두세요.',
  };
}

/** Reports a failed save once until a later save succeeds. */
export function reportSaveFailure(error: unknown): void {
  useSaveStatus.setState({ state: 'failed' });
  if (failureShown) return;
  failureShown = true;
  console.warn('[modu] 프로젝트 저장 실패', error);
  const copy = describeStorageError(error);
  toast.error(copy.title, { id: SAVE_TOAST_ID, description: copy.description, duration: 10000 });
}

/** Clears a previous failure notice and, once per session, asks for durable storage. */
export function reportSaveSuccess(): void {
  useSaveStatus.setState({ state: 'saved', savedAt: Date.now() });
  if (failureShown) {
    failureShown = false;
    toast.success('다시 저장되고 있어요.', { id: SAVE_TOAST_ID });
  }
  void requestPersistentStorage();
}

/**
 * Asks the browser to keep this site's data under storage pressure, and warns
 * when the quota is nearly used up. Runs at most once per session.
 */
export async function requestPersistentStorage(): Promise<void> {
  if (persistRequested) return;
  persistRequested = true;
  const storage = typeof navigator !== 'undefined' ? navigator.storage : undefined;
  if (!storage) return;
  try {
    if (storage.persisted && storage.persist && !(await storage.persisted())) {
      await storage.persist();
    }
    if (storage.estimate) {
      const { usage = 0, quota = 0 } = await storage.estimate();
      if (quota > 0 && usage / quota >= QUOTA_WARN_RATIO) {
        toast.warning('저장 공간이 거의 찼어요', {
          description: '쓰지 않는 프로젝트를 지우거나 파일로 내보내 두면 안전해요.',
          duration: 10000,
        });
      }
    }
  } catch {
    // Storage Manager is optional; saving still works without it.
  }
}

/**
 * Writes pending changes when the tab is hidden or closed. Installs once;
 * returns a cleanup for tests and hot reload.
 */
export function installSaveGuards(flush: () => Promise<void>): () => void {
  if (typeof window === 'undefined' || guardsInstalled) return () => {};
  guardsInstalled = true;
  const onHide = () => {
    void flush();
  };
  const onVisibility = () => {
    if (document.visibilityState === 'hidden') void flush();
  };
  window.addEventListener('pagehide', onHide);
  document.addEventListener('visibilitychange', onVisibility);
  return () => {
    guardsInstalled = false;
    window.removeEventListener('pagehide', onHide);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}

/** Test-only: forget per-session flags. */
export function resetSaveGuardStateForTests(): void {
  failureShown = false;
  persistRequested = false;
  useSaveStatus.setState({ state: 'idle', savedAt: null });
}
