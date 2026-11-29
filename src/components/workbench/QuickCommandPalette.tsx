import { Command } from 'cmdk';
import { Keyboard, Moon, Plus, Ruler, Search, Share, Sun } from 'lucide-react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { Kbd, MODAL_BACKDROP_CLASS, MODAL_CARD_CLASS } from '@/components/ui';
import { searchCatalog } from '@/registry/catalog';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

// Rows follow the shared MenuItem look; the keyboard-highlighted row uses the soft accent tone.
const ITEM_CLASS =
  'flex min-h-10 cursor-pointer items-center gap-2.5 rounded-[8px] px-3 py-1.5 text-ui-md font-medium text-[var(--studio-text)] aria-selected:bg-[var(--studio-accent-soft)] aria-selected:text-[var(--studio-accent-text)]';

const GROUP_CLASS =
  '[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-ui-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[var(--studio-text-muted)]';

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
      className={`${MODAL_BACKDROP_CLASS} z-50 items-start pt-20`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="빠른 실행 및 컴포넌트 삽입"
        onClick={(e) => e.stopPropagation()}
        className={`${MODAL_CARD_CLASS} w-full max-w-xl`}
      >
        <Command shouldFilter={false}>
          <div className="flex h-14 items-center gap-2.5 border-b border-[var(--studio-border)] px-4">
            <Search className="h-[18px] w-[18px] shrink-0 text-[var(--studio-text-muted)]" />
            <Command.Input
              autoFocus
              value={query}
              onValueChange={setQuery}
              placeholder="넣을 모듈이나 명령을 찾아보세요 (차트, ㅊㅌ, 모달…)"
              className="min-w-0 flex-1 bg-transparent text-ui-lg text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:outline-none"
            />
            <Kbd>Esc</Kbd>
          </div>

          <Command.List className="max-h-[420px] overflow-y-auto p-1.5">
            {matches.length === 0 ? (
              <div className="py-8 text-center text-ui-sm text-[var(--studio-text-muted)]">
                일치하는 컴포넌트가 없습니다.
              </div>
            ) : (
              <Command.Group heading="바로 넣기" className={GROUP_CLASS}>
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
                    className={`${ITEM_CLASS} justify-between`}
                  >
                    <div className="min-w-0">
                      <div className="truncate">{item.koName}</div>
                      <div className="truncate text-ui-xs font-normal opacity-70">
                        {item.description}
                      </div>
                    </div>
                    <Plus className="h-4 w-4 shrink-0 opacity-70" />
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            <Command.Group
              heading="작업 공간 명령"
              className={`mt-1.5 border-t border-[var(--studio-border)] pt-1 ${GROUP_CLASS}`}
            >
              <Command.Item
                value="__export__"
                onSelect={() => {
                  setOpen(false);
                  useCanvasSessionStore.getState().setOutputDrawerOpen(true);
                }}
                className={ITEM_CLASS}
              >
                <Share className="h-4 w-4 shrink-0" /> 내보내기 열기 (AI 스펙 · 캡처 · 코드)
              </Command.Item>
              <Command.Item
                value="__rulers__"
                onSelect={() => {
                  setOpen(false);
                  useCanvasSessionStore.getState().toggleRulers();
                }}
                className={ITEM_CLASS}
              >
                <Ruler className="h-4 w-4 shrink-0" />
                <span className="flex-1">눈금자 켜고 끄기</span>
                <Kbd>⇧R</Kbd>
              </Command.Item>
              <Command.Item
                value="__theme__"
                onSelect={() => {
                  setOpen(false);
                  useCanvasSessionStore.getState().toggleStudioTheme();
                }}
                className={ITEM_CLASS}
              >
                {studioTheme === 'dark' ? (
                  <Sun className="h-4 w-4 shrink-0" />
                ) : (
                  <Moon className="h-4 w-4 shrink-0" />
                )}
                {studioTheme === 'dark' ? '밝은 화면으로 바꾸기' : '어두운 화면으로 바꾸기'}
              </Command.Item>
              <Command.Item
                value="__shortcuts__"
                onSelect={() => {
                  setOpen(false);
                  useCanvasSessionStore.getState().setShortcutsModalOpen(true);
                }}
                className={ITEM_CLASS}
              >
                <Keyboard className="h-4 w-4 shrink-0" />
                <span className="flex-1">단축키 보기</span>
                <Kbd>?</Kbd>
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
