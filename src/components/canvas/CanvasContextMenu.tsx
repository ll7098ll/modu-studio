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
import { Kbd, MenuDivider, MenuItem } from '@/components/ui';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { isUngroupable, useStudioStore } from '@/store/useStudioStore';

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
  const isGroup = node.childIds.length > 0 && isUngroupable(node);

  const menuW = 248;
  const menuH = 470;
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
      className="fixed z-50 rounded-card border border-[var(--studio-border)] bg-[var(--studio-surface)] p-1.5 text-[var(--studio-text)] select-none"
    >
      <div className="flex items-center justify-between gap-2 px-2.5 pt-1 pb-0.5 text-ui-xs text-[var(--studio-text-muted)]">
        <span className="truncate font-semibold">
          {isMulti ? `${activeIds.length}개 레이어 선택됨` : node.name}
        </span>
        <span className="font-mono">{node.markId}</span>
      </div>
      <MenuDivider />

      <MenuItem
        dense
        icon={<Copy className="h-4 w-4" />}
        trailing={<Kbd>⌘D</Kbd>}
        onClick={() =>
          run(() => {
            const dupes = useStudioStore.getState().duplicateNodes(activeIds);
            if (dupes.length > 0) setSelectedIds(dupes);
          })
        }
      >
        복제
      </MenuItem>

      <MenuItem
        dense
        icon={<Paintbrush className="h-4 w-4" />}
        trailing={<Kbd>⌥⌘C</Kbd>}
        onClick={() =>
          run(() => {
            setCopiedStyle(node.styleOverride ? { ...node.styleOverride } : {});
            toast.success('스타일 속성을 복사했습니다.');
          })
        }
      >
        스타일 복사
      </MenuItem>

      <MenuItem
        dense
        icon={<ClipboardPaste className="h-4 w-4" />}
        trailing={<Kbd>⌥⌘V</Kbd>}
        disabled={!copiedStyle}
        onClick={() =>
          run(() => {
            if (!copiedStyle) return;
            useStudioStore.getState().updateNodeStyle(activeIds, copiedStyle);
            toast.success('복사된 스타일을 적용했습니다.');
          })
        }
      >
        스타일 붙여넣기
      </MenuItem>

      <MenuDivider />

      {/* Z-Order */}
      {!node.parentId && (
        <>
          <MenuItem
            dense
            icon={<ArrowUpToLine className="h-4 w-4" />}
            trailing={<Kbd>]</Kbd>}
            onClick={() => run(() => useStudioStore.getState().reorderZIndex(node.id, 'front'))}
          >
            맨 앞으로 가져오기
          </MenuItem>
          <MenuItem
            dense
            icon={<ArrowUp className="h-4 w-4" />}
            onClick={() => run(() => useStudioStore.getState().reorderZIndex(node.id, 'forward'))}
          >
            앞으로 가져오기
          </MenuItem>
          <MenuItem
            dense
            icon={<ArrowDown className="h-4 w-4" />}
            onClick={() => run(() => useStudioStore.getState().reorderZIndex(node.id, 'backward'))}
          >
            뒤로 보내기
          </MenuItem>
          <MenuItem
            dense
            icon={<ArrowDownToLine className="h-4 w-4" />}
            trailing={<Kbd>[</Kbd>}
            onClick={() => run(() => useStudioStore.getState().reorderZIndex(node.id, 'back'))}
          >
            맨 뒤로 보내기
          </MenuItem>
          <MenuDivider />
        </>
      )}

      {/* Grouping & Composition */}
      {isMulti && (
        <>
          <MenuItem
            dense
            icon={<Group className="h-4 w-4" />}
            trailing={<Kbd>⌘G</Kbd>}
            onClick={() =>
              run(() => {
                const gid = useStudioStore.getState().groupNodes(activeIds, 'group');
                if (gid) selectOnly(gid);
              })
            }
          >
            그룹 묶기
          </MenuItem>
          <MenuItem
            dense
            icon={<Layers className="h-4 w-4" />}
            trailing={<Kbd>⇧A</Kbd>}
            onClick={() =>
              run(() => {
                const gid = useStudioStore.getState().groupNodes(activeIds, 'auto-layout');
                if (gid) selectOnly(gid);
              })
            }
          >
            오토 레이아웃 추가
          </MenuItem>
        </>
      )}

      {isGroup && (
        <MenuItem
          dense
          icon={<Ungroup className="h-4 w-4" />}
          trailing={<Kbd>⇧⌘G</Kbd>}
          onClick={() =>
            run(() => {
              const released = useStudioStore.getState().ungroupNode(node.id);
              setSelectedIds(released);
            })
          }
        >
          그룹 해제
        </MenuItem>
      )}

      {node.parentId && (
        <MenuItem
          dense
          icon={<Unlink2 className="h-4 w-4 text-[var(--studio-warn)]" />}
          onClick={() => run(() => useStudioStore.getState().detachNodeToRoot(node.id))}
        >
          호스트에서 분리
        </MenuItem>
      )}

      <MenuItem
        dense
        icon={<Bookmark className="h-4 w-4 text-[var(--studio-component)]" />}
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
      >
        라이브러리 컴포넌트로 저장
      </MenuItem>

      <MenuDivider />

      <MenuItem
        dense
        icon={node.locked ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
        onClick={() =>
          run(() =>
            useStudioStore.getState().updateNode(node.id, (n) => {
              n.locked = !n.locked;
            }),
          )
        }
      >
        {node.locked ? '잠금 해제' : '잠금'}
      </MenuItem>

      <MenuItem
        dense
        icon={node.visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        onClick={() =>
          run(() =>
            useStudioStore.getState().updateNode(node.id, (n) => {
              n.visible = !n.visible;
            }),
          )
        }
      >
        {node.visible ? '레이어 숨기기' : '레이어 표시'}
      </MenuItem>

      <MenuItem
        dense
        tone="danger"
        icon={<Trash2 className="h-4 w-4" />}
        trailing={<Kbd>Del</Kbd>}
        onClick={() =>
          run(() => {
            useStudioStore.getState().deleteNodes(activeIds);
            selectOnly(null);
          })
        }
      >
        삭제
      </MenuItem>
    </div>
  );
}
