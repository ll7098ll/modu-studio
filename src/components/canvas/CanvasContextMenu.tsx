import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUp,
  ArrowUpToLine,
  Bookmark,
  ClipboardPaste,
  Copy,
  Eye,
  EyeOff,
  Group,
  Layers,
  Lock,
  Paintbrush,
  Trash2,
  Ungroup,
  Unlink2,
  Unlock,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

export function CanvasContextMenu() {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const contextMenu = useCanvasSessionStore((s) => s.contextMenu);
  const setContextMenu = useCanvasSessionStore((s) => s.setContextMenu);
  const selectedIds = useCanvasSessionStore((s) => s.selectedIds);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setSelectedIds = useCanvasSessionStore((s) => s.setSelectedIds);
  const copiedStyle = useCanvasSessionStore((s) => s.copiedStyle);
  const setCopiedStyle = useCanvasSessionStore((s) => s.setCopiedStyle);

  const project = useStudioStore((s) => s.project);
  const artboard = project.artboards[project.activeArtboardId];

  useEffect(() => {
    if (!contextMenu) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setContextMenu(null);
      }
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [contextMenu, setContextMenu]);

  if (!contextMenu || !artboard) return null;

  const node = artboard.nodes[contextMenu.nodeId];
  if (!node) return null;

  const activeIds = selectedIds.includes(node.id) ? selectedIds : [node.id];
  const isMulti = activeIds.length >= 2;
  const isGroup = node.childIds.length > 0;

  const menuW = 224;
  const menuH = 380;
  const left = Math.min(contextMenu.x, Math.max(8, window.innerWidth - menuW - 8));
  const top = Math.min(contextMenu.y, Math.max(8, window.innerHeight - menuH - 8));

  const run = (fn: () => void) => {
    fn();
    setContextMenu(null);
  };

  return (
    <div
      ref={menuRef}
      role="menu"
      style={{ left, top, width: menuW, boxShadow: 'var(--studio-shadow-popover)' }}
      className="fixed z-50 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-surface)] p-1 text-[11.5px] text-[var(--studio-text)] select-none"
    >
      <div className="flex items-center justify-between px-2 py-1 text-[10px] text-[var(--studio-text-muted)]">
        <span className="truncate font-medium">
          {isMulti ? `${activeIds.length}개 레이어 선택됨` : node.name}
        </span>
        <span className="font-mono">{node.markId}</span>
      </div>
      <div className="my-1 h-px bg-[var(--studio-border)]" />

      <button
        type="button"
        role="menuitem"
        onClick={() =>
          run(() => {
            const dupes = useStudioStore.getState().duplicateNodes(activeIds);
            if (dupes.length > 0) setSelectedIds(dupes);
          })
        }
        className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-accent)] hover:text-white"
      >
        <span className="flex items-center gap-2">
          <Copy className="h-3.5 w-3.5" /> 복제
        </span>
        <span className="font-mono text-[10px] opacity-60">⌘D</span>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() =>
          run(() => {
            setCopiedStyle(node.styleOverride ? { ...node.styleOverride } : {});
            toast.success('스타일 속성을 복사했습니다.');
          })
        }
        className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-accent)] hover:text-white"
      >
        <span className="flex items-center gap-2">
          <Paintbrush className="h-3.5 w-3.5" /> 스타일 복사
        </span>
        <span className="font-mono text-[10px] opacity-60">⌥⌘C</span>
      </button>

      <button
        type="button"
        role="menuitem"
        disabled={!copiedStyle}
        onClick={() =>
          run(() => {
            if (!copiedStyle) return;
            useStudioStore.getState().updateNodeStyle(activeIds, copiedStyle);
            toast.success('복사된 스타일을 적용했습니다.');
          })
        }
        className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-accent)] hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-inherit"
      >
        <span className="flex items-center gap-2">
          <ClipboardPaste className="h-3.5 w-3.5" /> 스타일 붙여넣기
        </span>
        <span className="font-mono text-[10px] opacity-60">⌥⌘V</span>
      </button>

      <div className="my-1 h-px bg-[var(--studio-border)]" />

      {/* Z-Order */}
      {!node.parentId && (
        <>
          <button
            type="button"
            role="menuitem"
            onClick={() => run(() => useStudioStore.getState().reorderZIndex(node.id, 'front'))}
            className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-hover)]"
          >
            <span className="flex items-center gap-2">
              <ArrowUpToLine className="h-3.5 w-3.5 text-[var(--studio-text-secondary)]" /> 맨
              앞으로 가져오기
            </span>
            <span className="font-mono text-[10px] text-[var(--studio-text-muted)]">]</span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => run(() => useStudioStore.getState().reorderZIndex(node.id, 'forward'))}
            className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-hover)]"
          >
            <span className="flex items-center gap-2">
              <ArrowUp className="h-3.5 w-3.5 text-[var(--studio-text-secondary)]" /> 앞으로
              가져오기
            </span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => run(() => useStudioStore.getState().reorderZIndex(node.id, 'backward'))}
            className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-hover)]"
          >
            <span className="flex items-center gap-2">
              <ArrowDown className="h-3.5 w-3.5 text-[var(--studio-text-secondary)]" /> 뒤로 보내기
            </span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => run(() => useStudioStore.getState().reorderZIndex(node.id, 'back'))}
            className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-hover)]"
          >
            <span className="flex items-center gap-2">
              <ArrowDownToLine className="h-3.5 w-3.5 text-[var(--studio-text-secondary)]" /> 맨
              뒤로 보내기
            </span>
            <span className="font-mono text-[10px] text-[var(--studio-text-muted)]">[</span>
          </button>
          <div className="my-1 h-px bg-[var(--studio-border)]" />
        </>
      )}

      {/* Grouping & Composition */}
      {isMulti && (
        <>
          <button
            type="button"
            role="menuitem"
            onClick={() =>
              run(() => {
                const gid = useStudioStore.getState().groupNodes(activeIds, 'group');
                if (gid) selectOnly(gid);
              })
            }
            className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-accent)] hover:text-white"
          >
            <span className="flex items-center gap-2">
              <Group className="h-3.5 w-3.5" /> 그룹 묶기
            </span>
            <span className="font-mono text-[10px] opacity-60">⌘G</span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() =>
              run(() => {
                const gid = useStudioStore.getState().groupNodes(activeIds, 'auto-layout');
                if (gid) selectOnly(gid);
              })
            }
            className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-accent)] hover:text-white"
          >
            <span className="flex items-center gap-2">
              <Layers className="h-3.5 w-3.5" /> 오토 레이아웃 추가
            </span>
            <span className="font-mono text-[10px] opacity-60">⇧A</span>
          </button>
        </>
      )}

      {isGroup && (
        <button
          type="button"
          role="menuitem"
          onClick={() =>
            run(() => {
              const released = useStudioStore.getState().ungroupNode(node.id);
              setSelectedIds(released);
            })
          }
          className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-hover)]"
        >
          <span className="flex items-center gap-2">
            <Ungroup className="h-3.5 w-3.5 text-[var(--studio-text-secondary)]" /> 그룹 해제
          </span>
          <span className="font-mono text-[10px] text-[var(--studio-text-muted)]">⇧⌘G</span>
        </button>
      )}

      {node.parentId && (
        <button
          type="button"
          role="menuitem"
          onClick={() => run(() => useStudioStore.getState().detachNodeToRoot(node.id))}
          className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-hover)]"
        >
          <span className="flex items-center gap-2">
            <Unlink2 className="h-3.5 w-3.5 text-[var(--studio-warn)]" /> 호스트에서 분리
          </span>
        </button>
      )}

      <button
        type="button"
        role="menuitem"
        onClick={() =>
          run(() => {
            void useStudioStore
              .getState()
              .saveSelectionAsPrefab(
                activeIds,
                isMulti ? `컴포넌트 세트 (${activeIds.length})` : node.name,
              )
              .then((saved) => {
                if (saved) toast.success(`"${saved.name}"을(를) 에셋 라이브러리에 저장했습니다.`);
              });
          })
        }
        className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-hover)]"
      >
        <span className="flex items-center gap-2">
          <Bookmark className="h-3.5 w-3.5 text-[var(--studio-component)]" /> 라이브러리 컴포넌트로
          저장
        </span>
      </button>

      <div className="my-1 h-px bg-[var(--studio-border)]" />

      <button
        type="button"
        role="menuitem"
        onClick={() =>
          run(() =>
            useStudioStore.getState().updateNode(node.id, (n) => {
              n.locked = !n.locked;
            }),
          )
        }
        className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-hover)]"
      >
        <span className="flex items-center gap-2">
          {node.locked ? (
            <Unlock className="h-3.5 w-3.5 text-[var(--studio-text-secondary)]" />
          ) : (
            <Lock className="h-3.5 w-3.5 text-[var(--studio-text-secondary)]" />
          )}
          {node.locked ? '잠금 해제' : '잠금'}
        </span>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() =>
          run(() =>
            useStudioStore.getState().updateNode(node.id, (n) => {
              n.visible = !n.visible;
            }),
          )
        }
        className="flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--studio-hover)]"
      >
        <span className="flex items-center gap-2">
          {node.visible ? (
            <EyeOff className="h-3.5 w-3.5 text-[var(--studio-text-secondary)]" />
          ) : (
            <Eye className="h-3.5 w-3.5 text-[var(--studio-text-secondary)]" />
          )}
          {node.visible ? '레이어 숨기기' : '레이어 표시'}
        </span>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() =>
          run(() => {
            useStudioStore.getState().deleteNodes(activeIds);
            selectOnly(null);
          })
        }
        className="mt-0.5 flex w-full items-center justify-between rounded-[4px] px-2 py-1.5 text-[var(--studio-danger)] hover:bg-[var(--studio-danger)] hover:text-white"
      >
        <span className="flex items-center gap-2">
          <Trash2 className="h-3.5 w-3.5" /> 삭제
        </span>
        <span className="font-mono text-[10px] opacity-70">Del</span>
      </button>
    </div>
  );
}
