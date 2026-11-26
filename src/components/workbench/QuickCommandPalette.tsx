import { Command } from 'cmdk';
import { Keyboard, Moon, Plus, Ruler, Search, Sparkles, Sun } from 'lucide-react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { searchCatalog } from '@/registry/catalog';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

export function QuickCommandPalette() {
  const open = useCanvasSessionStore((s) => s.commandPaletteOpen);
  const setOpen = useCanvasSessionStore((s) => s.setCommandPaletteOpen);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const studioTheme = useCanvasSessionStore((s) => s.studioTheme);
  const [query, setQuery] = useState('');

  const matches = useMemo(() => searchCatalog(query).slice(0, 24), [query]);

  if (!open) return null;

  return (
    <div
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-20 backdrop-blur-[2px]"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="빠른 실행 및 컴포넌트 삽입"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: 'var(--studio-shadow-popover)' }}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)]"
      >
        <Command shouldFilter={false}>
          <div className="flex items-center gap-2 border-b border-[var(--studio-border)] px-3.5 py-2.5">
            <Search className="h-4 w-4 text-[var(--studio-accent)]" />
            <Command.Input
              autoFocus
              value={query}
              onValueChange={setQuery}
              placeholder="컴포넌트 삽입 또는 명령 검색 (예: 차트, ㅊㅌ, 모달, AI...)"
              className="flex-1 bg-transparent text-[13px] text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:outline-none"
            />
            <kbd className="rounded-[4px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--studio-text-muted)]">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-1.5">
            {matches.length === 0 ? (
              <div className="py-8 text-center text-xs text-[var(--studio-text-muted)]">
                일치하는 컴포넌트가 없습니다.
              </div>
            ) : (
              <Command.Group
                heading="컴포넌트 즉시 삽입"
                className="text-[10px] font-semibold text-[var(--studio-text-muted)] [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1"
              >
                {matches.map((item) => (
                  <Command.Item
                    key={item.type}
                    value={item.type}
                    onSelect={() => {
                      const id = useStudioStore.getState().addBlockAt(item.type, 100, 100);
                      selectOnly(id);
                      setOpen(false);
                      setQuery('');
                      toast.success(`"${item.koName}" 레이어를 삽입했습니다.`);
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-[6px] px-2.5 py-1.5 text-[12px] text-[var(--studio-text)] aria-selected:bg-[var(--studio-accent)] aria-selected:text-white"
                  >
                    <div className="min-w-0">
                      <div className="font-medium">{item.koName}</div>
                      <div className="truncate text-[10.5px] opacity-65">{item.description}</div>
                    </div>
                    <Plus className="h-3.5 w-3.5 shrink-0 opacity-75" />
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            <Command.Group
              heading="워크스페이스 명령"
              className="mt-1.5 border-t border-[var(--studio-border)] pt-1.5 text-[10px] font-semibold text-[var(--studio-text-muted)] [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1"
            >
              <Command.Item
                value="__export__"
                onSelect={() => {
                  setOpen(false);
                  useCanvasSessionStore.getState().setOutputDrawerOpen(true);
                }}
                className="flex cursor-pointer items-center gap-2 rounded-[6px] px-2.5 py-1.5 text-[12px] text-[var(--studio-accent)] aria-selected:bg-[var(--studio-accent)] aria-selected:text-white"
              >
                <Sparkles className="h-3.5 w-3.5" /> AI 스펙 & 멀티 뷰 캡처 열기
              </Command.Item>
              <Command.Item
                value="__rulers__"
                onSelect={() => {
                  setOpen(false);
                  useCanvasSessionStore.getState().toggleRulers();
                }}
                className="flex cursor-pointer items-center gap-2 rounded-[6px] px-2.5 py-1.5 text-[12px] text-[var(--studio-text)] aria-selected:bg-[var(--studio-accent)] aria-selected:text-white"
              >
                <Ruler className="h-3.5 w-3.5" /> 픽셀 눈금자 토글 (⇧R)
              </Command.Item>
              <Command.Item
                value="__theme__"
                onSelect={() => {
                  setOpen(false);
                  useCanvasSessionStore.getState().toggleStudioTheme();
                }}
                className="flex cursor-pointer items-center gap-2 rounded-[6px] px-2.5 py-1.5 text-[12px] text-[var(--studio-text)] aria-selected:bg-[var(--studio-accent)] aria-selected:text-white"
              >
                {studioTheme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
                스튜디오 테마 전환 ({studioTheme === 'dark' ? '라이트' : '다크'})
              </Command.Item>
              <Command.Item
                value="__shortcuts__"
                onSelect={() => {
                  setOpen(false);
                  useCanvasSessionStore.getState().setShortcutsModalOpen(true);
                }}
                className="flex cursor-pointer items-center gap-2 rounded-[6px] px-2.5 py-1.5 text-[12px] text-[var(--studio-text)] aria-selected:bg-[var(--studio-accent)] aria-selected:text-white"
              >
                <Keyboard className="h-3.5 w-3.5" /> 키보드 단축키 보기 (?)
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
