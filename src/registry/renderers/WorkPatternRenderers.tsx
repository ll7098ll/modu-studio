import {
  AlertCircle,
  Archive,
  Bell,
  Calendar,
  Check,
  ChevronDown,
  CircleCheck,
  Download,
  FileText,
  Filter,
  Globe,
  History,
  Lock,
  LogIn,
  LogOut,
  Plus,
  RotateCcw,
  SearchX,
  Settings,
  Trash2,
  UploadCloud,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import type { SandboxNode } from '@/types/studio';
import type { RendererContext } from './CoreFamilyRenderers';

const str = (node: SandboxNode, key: string, fb: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fb;

const num = (node: SandboxNode, key: string, fb: number) =>
  typeof node.props[key] === 'number' && !Number.isNaN(node.props[key])
    ? (node.props[key] as number)
    : fb;

const list = (node: SandboxNode, key: string, fb: string) =>
  (str(node, key, fb) || fb)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

const rows = (node: SandboxNode, key: string, fb: string): string[][] =>
  (str(node, key, fb) || fb)
    .split(';')
    .map((row) => row.split('|').map((cell) => cell.trim()))
    .filter((row) => Boolean(row[0]));

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const TEXT = 'var(--bs-text)';
const MUTED = 'var(--bs-text-muted)';
const ACCENT = 'var(--bs-accent)';
const ACCENT_FG = 'var(--bs-accent-fg)';
const BORDER = 'var(--bs-border)';
const DANGER = 'var(--bs-destructive)';
const SUCCESS = 'var(--bs-success)';
const WARNING = 'var(--bs-warning)';
const ACCENT_TINT = 'color-mix(in srgb, var(--bs-accent) 12%, transparent)';
const DANGER_TINT = 'color-mix(in srgb, var(--bs-destructive) 10%, transparent)';
const WARNING_TINT = 'color-mix(in srgb, var(--bs-warning) 14%, transparent)';

const card: CSSProperties = {
  background: 'var(--bs-surface)',
  borderColor: BORDER,
  borderRadius: 'var(--bs-radius-md)',
  boxShadow: 'var(--bs-shadow-sm)',
  color: TEXT,
};

const raised: CSSProperties = { ...card, boxShadow: 'var(--bs-shadow-md)' };

const muted: CSSProperties = {
  background: 'var(--bs-surface-muted)',
  borderColor: BORDER,
  borderRadius: 'var(--bs-radius-sm)',
  color: TEXT,
};

const field: CSSProperties = {
  background: 'var(--bs-surface)',
  borderColor: BORDER,
  borderRadius: 'var(--bs-radius-sm)',
  color: TEXT,
};

const accent: CSSProperties = {
  background: ACCENT,
  color: ACCENT_FG,
  borderRadius: 'var(--bs-radius-sm)',
};

type Icon = ComponentType<{ className?: string; style?: CSSProperties }>;

function Button({
  label,
  primary = false,
  danger = false,
  icon: Glyph,
}: {
  label: string;
  primary?: boolean;
  danger?: boolean;
  icon?: Icon;
}) {
  const style: CSSProperties = primary
    ? accent
    : danger
      ? { ...field, borderColor: DANGER, color: DANGER }
      : field;
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 text-xs font-semibold ${primary ? '' : 'border'}`}
      style={style}
    >
      {Glyph && <Glyph className="h-3.5 w-3.5" />}
      {label}
    </span>
  );
}

/** Centered illustration + copy + actions used by the empty, error and permission states. */
function StatePanel({
  icon: Glyph,
  tone = ACCENT,
  tint = ACCENT_TINT,
  title,
  body,
  children,
}: {
  icon: Icon;
  tone?: string;
  tint?: string;
  title: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2 px-4 text-center">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
        style={{ background: tint, color: tone }}
      >
        <Glyph className="h-5 w-5" />
      </span>
      <span className="text-sm font-bold">{title}</span>
      {body && (
        <span className="max-w-sm text-xs leading-relaxed" style={{ color: MUTED }}>
          {body}
        </span>
      )}
      {children}
    </div>
  );
}

/**
 * Renderers for states and work patterns (bundle D). Built for admin screens: dense 12-13px
 * text, real affordances (buttons, checkboxes, progress) and theme tokens only.
 */
export function WorkPatternRenderer(ctx: RendererContext): ReactNode {
  const { node } = ctx;
  const isNarrow = node.bounds.width <= 420;

  switch (node.componentType) {
    case 'data-bulk-actions': {
      const actions = list(node, 'items', '내보내기,삭제');
      const count = str(node, 'count', '3');
      const iconOf = (label: string, idx: number): Icon =>
        idx === actions.length - 1 ? Trash2 : /보관/.test(label) ? Archive : Download;
      const floating = node.variant === 'floating';
      const compact = node.variant === 'compact';
      return (
        <div
          role="toolbar"
          aria-label={`${count}개 선택됨`}
          className={`flex h-full w-full items-center gap-2 px-3 ${floating ? 'border' : ''}`}
          style={
            floating
              ? { ...raised, background: TEXT, color: 'var(--bs-surface)', borderColor: TEXT }
              : { background: ACCENT_TINT, borderRadius: 'var(--bs-radius-sm)', color: TEXT }
          }
        >
          <span
            className="flex h-4 w-4 shrink-0 items-center justify-center rounded-sm"
            style={{
              background: floating ? 'var(--bs-surface)' : ACCENT,
              color: floating ? TEXT : ACCENT_FG,
            }}
          >
            <Check className="h-3 w-3" />
          </span>
          <span className="shrink-0 text-xs font-bold">{`${count}개 선택됨`}</span>
          <span
            className="mx-1 h-4 w-px shrink-0"
            style={{ background: floating ? MUTED : BORDER }}
          />
          <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden">
            {actions.map((label, idx) => {
              const Glyph = iconOf(label, idx);
              const danger = idx === actions.length - 1;
              return compact ? (
                <span
                  key={label}
                  role="img"
                  aria-label={label}
                  className="flex h-7 w-7 shrink-0 items-center justify-center"
                  style={{ color: danger ? DANGER : floating ? 'var(--bs-surface)' : TEXT }}
                >
                  <Glyph className="h-4 w-4" />
                </span>
              ) : floating ? (
                <span
                  key={label}
                  className="inline-flex shrink-0 items-center gap-1 px-2 py-1 text-xs font-semibold"
                  style={{ color: danger ? DANGER : 'var(--bs-surface)' }}
                >
                  <Glyph className="h-3.5 w-3.5" />
                  {label}
                </span>
              ) : (
                <Button key={label} label={label} icon={Glyph} danger={danger} />
              );
            })}
          </div>
          <span
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold"
            style={{ color: floating ? 'var(--bs-surface)' : MUTED }}
          >
            <X className="h-3.5 w-3.5" />
            {!compact && str(node, 'clearLabel', '선택 해제')}
          </span>
        </div>
      );
    }

    case 'data-table-empty': {
      const columns = list(node, 'columns', '이름,상태');
      const variant = node.variant;
      const icon: Icon =
        variant === 'error' ? AlertCircle : variant === 'filtered' ? SearchX : FileText;
      const title =
        variant === 'error'
          ? '목록을 불러오지 못했어요'
          : variant === 'filtered'
            ? '조건에 맞는 항목이 없어요'
            : str(node, 'title', '아직 아무것도 없어요');
      const body =
        variant === 'error'
          ? '잠시 뒤 다시 시도해 주세요. 계속되면 고객센터에 알려 주세요.'
          : variant === 'filtered'
            ? '걸어 둔 조건을 바꾸거나 모두 지워 보세요.'
            : str(node, 'body', '');
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={card}>
          <div
            className="grid shrink-0 border-b px-4 py-2.5 text-[11px] font-semibold"
            style={{
              gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
              background: 'var(--bs-surface-muted)',
              borderColor: BORDER,
              color: MUTED,
            }}
          >
            {columns.map((col) => (
              <span key={col} className="truncate">
                {col}
              </span>
            ))}
          </div>
          <StatePanel
            icon={icon}
            title={title}
            body={body}
            tone={variant === 'error' ? DANGER : ACCENT}
            tint={variant === 'error' ? DANGER_TINT : ACCENT_TINT}
          >
            <div className="mt-1 flex flex-wrap justify-center gap-2">
              {variant === 'error' ? (
                <Button label="다시 시도" primary icon={RotateCcw} />
              ) : variant === 'filtered' ? (
                <Button label="조건 모두 지우기" icon={X} />
              ) : (
                <>
                  <Button label={str(node, 'cta', '추가하기')} primary icon={Plus} />
                  {str(node, 'secondary', '') && <Button label={str(node, 'secondary', '')} />}
                </>
              )}
            </div>
          </StatePanel>
        </div>
      );
    }

    case 'input-error-summary': {
      const errors = list(node, 'items', '입력을 확인해 주세요');
      if (node.variant === 'field') {
        return (
          <div className="flex h-full w-full flex-col justify-center gap-1" style={{ color: TEXT }}>
            <span className="text-xs font-semibold">{str(node, 'label', '이메일')}</span>
            <div
              className="flex h-9 shrink-0 items-center justify-between border-2 px-2.5 text-sm"
              style={{ ...field, borderColor: DANGER }}
            >
              <span>{str(node, 'value', 'hello@')}</span>
              <AlertCircle className="h-4 w-4" style={{ color: DANGER }} />
            </div>
            <span role="alert" className="text-[11px] font-medium" style={{ color: DANGER }}>
              {errors[0]}
            </span>
          </div>
        );
      }
      if (node.variant === 'banner') {
        return (
          <div
            role="alert"
            className="flex h-full w-full items-center gap-2.5 border-l-4 px-3.5 text-xs"
            style={{ background: DANGER_TINT, borderColor: DANGER, color: TEXT }}
          >
            <AlertCircle className="h-4 w-4 shrink-0" style={{ color: DANGER }} />
            <span className="font-semibold">
              {str(node, 'title', '입력한 내용을 확인해 주세요')}
            </span>
            <span className="min-w-0 truncate" style={{ color: MUTED }}>
              {`${errors.length}개 칸을 고쳐야 해요`}
            </span>
          </div>
        );
      }
      return (
        <div
          role="alert"
          className="flex h-full w-full flex-col gap-1.5 overflow-hidden border-l-4 p-3.5"
          style={{
            background: DANGER_TINT,
            borderColor: DANGER,
            borderRadius: 'var(--bs-radius-sm)',
            color: TEXT,
          }}
        >
          <span className="flex items-center gap-2 text-sm font-bold">
            <AlertCircle className="h-4 w-4 shrink-0" style={{ color: DANGER }} />
            {str(node, 'title', '입력한 내용을 확인해 주세요')}
          </span>
          <ul className="flex flex-col gap-1 pl-6 text-xs">
            {errors.map((error) => (
              <li
                key={error}
                className="list-disc underline underline-offset-2"
                style={{ color: DANGER }}
              >
                {error}
              </li>
            ))}
          </ul>
        </div>
      );
    }

    case 'overlay-page-loading': {
      const percent = clamp(Math.round(num(node, 'percent', 64)), 0, 100);
      const label = str(node, 'text', '자료를 불러오는 중이에요');
      if (node.variant === 'skeleton') {
        const bar = (w: string, h = 10) => (
          <span
            className="block animate-pulse rounded"
            style={{ width: w, height: h, background: 'var(--bs-surface-muted)' }}
          />
        );
        return (
          <div
            role="status"
            aria-busy="true"
            aria-label={label}
            className="flex h-full w-full flex-col gap-4 overflow-hidden border p-5"
            style={card}
          >
            <div className="flex items-center gap-3">
              <span
                className="h-10 w-10 shrink-0 animate-pulse rounded-full"
                style={{ background: 'var(--bs-surface-muted)' }}
              />
              <div className="flex flex-1 flex-col gap-2">
                {bar('40%', 12)}
                {bar('24%')}
              </div>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="animate-pulse rounded-lg"
                  style={{ background: 'var(--bs-surface-muted)' }}
                />
              ))}
            </div>
            {bar('90%')}
            {bar('72%')}
          </div>
        );
      }
      return (
        <div
          aria-busy="true"
          className="flex h-full w-full flex-col items-center justify-center gap-3 border"
          style={card}
        >
          {node.variant === 'progress' ? (
            <div className="flex w-3/5 max-w-sm flex-col gap-2">
              <div className="flex justify-between text-xs">
                <span>{label}</span>
                <span className="font-mono font-semibold">{percent}%</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2 w-full overflow-hidden rounded-full"
                style={{ background: 'var(--bs-surface-muted)' }}
              >
                <span
                  className="block h-full rounded-full"
                  style={{ width: `${percent}%`, background: ACCENT }}
                />
              </div>
            </div>
          ) : (
            <>
              <span
                className="h-9 w-9 animate-spin rounded-full border-[3px]"
                style={{ borderColor: 'var(--bs-surface-muted)', borderTopColor: ACCENT }}
              />
              <span className="text-xs" style={{ color: MUTED }}>
                {label}
              </span>
            </>
          )}
        </div>
      );
    }

    case 'overlay-offline': {
      const title = str(node, 'title', '인터넷 연결이 끊겼어요');
      const body = str(node, 'body', '');
      const cta = str(node, 'cta', '다시 시도');
      if (node.variant === 'screen') {
        return (
          <div role="alert" className="flex h-full w-full flex-col border" style={card}>
            <StatePanel icon={WifiOff} title={title} body={body} tone={WARNING} tint={WARNING_TINT}>
              <div className="mt-1">
                <Button label={cta} primary icon={RotateCcw} />
              </div>
            </StatePanel>
          </div>
        );
      }
      const toast = node.variant === 'toast';
      return (
        <div
          role="alert"
          className={`flex h-full w-full items-center gap-2.5 px-3.5 text-xs ${toast ? 'border' : ''}`}
          style={
            toast
              ? { ...raised, background: TEXT, color: 'var(--bs-surface)', borderColor: TEXT }
              : { background: WARNING_TINT, color: TEXT, borderRadius: 'var(--bs-radius-sm)' }
          }
        >
          <WifiOff
            className="h-4 w-4 shrink-0"
            style={{ color: toast ? 'var(--bs-surface)' : WARNING }}
          />
          <span className="font-semibold">{title}</span>
          {!toast && !isNarrow && (
            <span className="min-w-0 flex-1 truncate" style={{ color: MUTED }}>
              {body}
            </span>
          )}
          <span
            className={`${toast || isNarrow ? 'ml-auto' : ''} inline-flex shrink-0 items-center gap-1 font-semibold underline underline-offset-2`}
          >
            {cta}
          </span>
        </div>
      );
    }

    case 'overlay-no-results': {
      const query = str(node, 'query', '검색어');
      const suggestions = list(node, 'options', '');
      return (
        <div className="flex h-full w-full flex-col border" style={card}>
          <StatePanel
            icon={SearchX}
            title={`"${query}" ${str(node, 'title', '검색 결과가 없어요')}`}
            body={str(node, 'body', '')}
            tone={MUTED}
            tint="var(--bs-surface-muted)"
          >
            {node.variant === 'suggestions' && suggestions.length > 0 && (
              <div className="mt-1 flex flex-col items-center gap-1.5">
                <span className="text-[11px] font-semibold" style={{ color: MUTED }}>
                  이런 말로 찾아보세요
                </span>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {suggestions.map((s) => (
                    <span
                      key={s}
                      className="border px-2.5 py-1 text-xs"
                      style={{ ...field, borderRadius: 999, color: ACCENT }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {node.variant === 'reset' && (
              <div className="mt-1">
                <Button label={str(node, 'cta', '조건 초기화')} icon={RotateCcw} />
              </div>
            )}
          </StatePanel>
        </div>
      );
    }

    case 'overlay-no-access': {
      const variant = node.variant;
      const icon: Icon = variant === 'login' ? LogIn : Lock;
      const title =
        variant === 'login' ? '로그인이 필요해요' : str(node, 'title', '이 화면은 볼 수 없어요');
      const body = variant === 'login' ? '로그인하면 이어서 볼 수 있어요.' : str(node, 'body', '');
      return (
        <div className="flex h-full w-full flex-col border" style={card}>
          <StatePanel icon={icon} title={title} body={body}>
            {variant === 'request' && (
              <span className="text-[11px]" style={{ color: MUTED }}>
                {str(node, 'owner', '')}
              </span>
            )}
            <div className="mt-1 flex flex-wrap justify-center gap-2">
              {variant === 'login' ? (
                <Button label="로그인" primary icon={LogIn} />
              ) : variant === 'request' ? (
                <Button label={str(node, 'cta', '권한 요청하기')} primary />
              ) : null}
              <Button label={str(node, 'secondary', '홈으로 가기')} />
            </div>
          </StatePanel>
        </div>
      );
    }

    case 'overlay-upload-dialog': {
      const files = rows(node, 'items', '파일.pdf|1MB|50');
      const variant = node.variant;
      const allDone = variant === 'done';
      return (
        <div
          role="dialog"
          aria-label={str(node, 'title', '파일 올리기')}
          className="flex h-full w-full flex-col gap-3 overflow-hidden border p-4"
          style={raised}
        >
          <div className="flex shrink-0 items-center justify-between">
            <span className="text-sm font-bold">{str(node, 'title', '파일 올리기')}</span>
            <X className="h-4 w-4" style={{ color: MUTED }} />
          </div>
          {variant === 'dropzone' ? (
            <div
              className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2 border-2 border-dashed text-center"
              style={{ ...muted, borderColor: ACCENT, background: ACCENT_TINT }}
            >
              <UploadCloud className="h-8 w-8" style={{ color: ACCENT }} />
              <span className="text-sm font-semibold">여기에 파일을 놓으세요</span>
              <span className="px-4 text-[11px]" style={{ color: MUTED }}>
                {str(node, 'hint', '')}
              </span>
            </div>
          ) : (
            <ul className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
              {files.map(([name, size, pct], idx) => {
                const progress = allDone ? 100 : clamp(Number(pct) || 0, 0, 100);
                const done = progress >= 100;
                return (
                  <li
                    key={`${name}-${idx}`}
                    className="flex items-center gap-2.5 border p-2.5"
                    style={muted}
                  >
                    <FileText className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <div className="flex justify-between gap-2 text-xs">
                        <span className="truncate font-medium">{name}</span>
                        <span className="shrink-0" style={{ color: MUTED }}>
                          {done ? size : `${progress}%`}
                        </span>
                      </div>
                      <span
                        className="h-1.5 w-full overflow-hidden rounded-full"
                        style={{ background: BORDER }}
                      >
                        <span
                          className="block h-full rounded-full"
                          style={{ width: `${progress}%`, background: done ? SUCCESS : ACCENT }}
                        />
                      </span>
                    </div>
                    {done ? (
                      <CircleCheck className="h-4 w-4 shrink-0" style={{ color: SUCCESS }} />
                    ) : (
                      <X className="h-4 w-4 shrink-0" style={{ color: MUTED }} />
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          <div className="flex shrink-0 justify-end gap-2">
            <Button label={str(node, 'cancel', '취소')} />
            <Button label={str(node, 'cta', '완료')} primary />
          </div>
        </div>
      );
    }

    case 'overlay-notification-popover': {
      const items = rows(node, 'items', '알림|방금');
      const unread = clamp(Math.round(num(node, 'unread', 2)), 0, items.length);
      const empty = node.variant === 'empty';
      return (
        <div
          role="dialog"
          aria-label={str(node, 'title', '알림')}
          className="flex h-full w-full flex-col overflow-hidden border"
          style={raised}
        >
          <div
            className="flex shrink-0 items-center justify-between border-b px-4 py-3"
            style={{ borderColor: BORDER }}
          >
            <span className="flex items-center gap-2 text-sm font-bold">
              {str(node, 'title', '알림')}
              {!empty && unread > 0 && (
                <span className="rounded-full px-1.5 text-[10px] font-bold" style={accent}>
                  {unread}
                </span>
              )}
            </span>
            {!empty && (
              <span className="text-[11px] font-semibold" style={{ color: ACCENT }}>
                {str(node, 'markAll', '모두 읽음')}
              </span>
            )}
          </div>
          {node.variant === 'tabs' && (
            <div
              className="flex shrink-0 gap-4 border-b px-4 text-xs"
              style={{ borderColor: BORDER }}
            >
              {['전체', '나를 언급', '승인'].map((tab, idx) => (
                <span
                  key={tab}
                  className="border-b-2 py-2 font-semibold"
                  style={{
                    borderColor: idx === 0 ? ACCENT : 'transparent',
                    color: idx === 0 ? TEXT : MUTED,
                  }}
                >
                  {tab}
                </span>
              ))}
            </div>
          )}
          {empty ? (
            <StatePanel
              icon={Bell}
              title={str(node, 'emptyText', '새 알림이 없어요')}
              tone={MUTED}
              tint="var(--bs-surface-muted)"
            />
          ) : (
            <ul className="flex min-h-0 flex-1 flex-col overflow-hidden">
              {items.map(([textValue, time], idx) => {
                const isUnread = idx < unread;
                return (
                  <li
                    key={`${textValue}-${idx}`}
                    className="flex items-start gap-2.5 border-b px-4 py-2.5"
                    style={{
                      borderColor: BORDER,
                      background: isUnread ? ACCENT_TINT : 'transparent',
                    }}
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                      style={{ background: isUnread ? ACCENT : 'transparent' }}
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className={`text-xs leading-snug ${isUnread ? 'font-semibold' : ''}`}>
                        {textValue}
                      </span>
                      <span className="text-[10px]" style={{ color: MUTED }}>
                        {time}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      );
    }

    case 'nav-user-menu': {
      const name = str(node, 'name', '김하늘');
      const items = list(node, 'items', '설정,로그아웃');
      const iconFor = (label: string, idx: number): Icon =>
        idx === items.length - 1
          ? LogOut
          : /설정/.test(label)
            ? Settings
            : /프로필/.test(label)
              ? User
              : FileText;
      const avatar = (
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold"
          style={{ background: ACCENT_TINT, color: ACCENT }}
        >
          {name.slice(0, 1)}
        </span>
      );
      if (node.variant === 'compact') {
        return (
          <div className="flex h-full w-full items-start">
            <span
              className="flex items-center gap-2 border px-2 py-1.5"
              style={{ ...field, borderRadius: 999 }}
            >
              {avatar}
              <span className="text-sm font-semibold">{name}</span>
              <ChevronDown className="h-4 w-4" style={{ color: MUTED }} />
            </span>
          </div>
        );
      }
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={raised}>
          <div
            className="flex shrink-0 items-center gap-2.5 border-b px-3.5 py-3"
            style={{ borderColor: BORDER }}
          >
            {avatar}
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-bold">{name}</span>
              <span className="truncate text-[11px]" style={{ color: MUTED }}>
                {str(node, 'email', '')}
              </span>
            </div>
          </div>
          {node.variant === 'workspace' && (
            <div
              className="flex shrink-0 items-center gap-2 border-b px-3.5 py-2 text-xs"
              style={{ borderColor: BORDER }}
            >
              <span className="h-5 w-5 shrink-0 rounded" style={accent} />
              <span className="flex-1 truncate font-semibold">{str(node, 'workspace', '')}</span>
              <span style={{ color: ACCENT }}>바꾸기</span>
            </div>
          )}
          <ul className="flex min-h-0 flex-1 flex-col py-1">
            {items.map((label, idx) => {
              const Glyph = iconFor(label, idx);
              const last = idx === items.length - 1;
              return (
                <li
                  key={label}
                  className={`flex items-center gap-2.5 px-3.5 py-2 text-[13px] ${last ? 'mt-auto border-t' : ''}`}
                  style={{ borderColor: BORDER, color: last ? DANGER : TEXT }}
                >
                  <Glyph className="h-4 w-4 shrink-0" style={{ color: last ? DANGER : MUTED }} />
                  {label}
                </li>
              );
            })}
          </ul>
        </div>
      );
    }

    case 'nav-language-switcher': {
      const options = list(node, 'options', '한국어,English');
      const current = str(node, 'current', options[0] ?? '');
      if (node.variant === 'inline') {
        return (
          <div className="flex h-full w-full flex-wrap content-center items-center gap-x-1 text-xs">
            {options.map((opt, idx) => (
              <span key={opt} className="flex items-center gap-1">
                {idx > 0 && <span style={{ color: BORDER }}>|</span>}
                <span
                  className="px-1 font-semibold"
                  style={{ color: opt === current ? ACCENT : MUTED }}
                >
                  {opt}
                </span>
              </span>
            ))}
          </div>
        );
      }
      const trigger = (
        <span
          className="inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1.5 text-xs font-semibold"
          style={field}
        >
          <Globe className="h-3.5 w-3.5" style={{ color: MUTED }} />
          {node.variant === 'button' ? current.slice(0, 2) : current}
          <ChevronDown className="h-3.5 w-3.5" style={{ color: MUTED }} />
        </span>
      );
      if (node.variant === 'button') {
        return <div className="flex h-full w-full items-start">{trigger}</div>;
      }
      return (
        <div className="flex h-full w-full flex-col items-start gap-1.5">
          {trigger}
          <ul
            aria-label="언어"
            className="flex w-full flex-col overflow-hidden border py-1"
            style={raised}
          >
            {options.map((opt) => (
              <li
                key={opt}
                aria-current={opt === current ? 'true' : undefined}
                className="flex items-center justify-between px-3 py-1.5 text-xs"
                style={{ background: opt === current ? ACCENT_TINT : 'transparent' }}
              >
                {opt}
                {opt === current && <Check className="h-3.5 w-3.5" style={{ color: ACCENT }} />}
              </li>
            ))}
          </ul>
        </div>
      );
    }

    case 'input-date-range-presets': {
      const options = list(node, 'options', '오늘,지난 7일');
      const current = str(node, 'current', options[0] ?? '');
      const value = str(node, 'value', '');
      const valueBox = (
        <span
          className="inline-flex min-w-0 items-center gap-2 border px-2.5 py-1.5 text-xs"
          style={field}
        >
          <Calendar className="h-3.5 w-3.5 shrink-0" style={{ color: ACCENT }} />
          <span className="truncate font-mono">{value}</span>
        </span>
      );
      if (node.variant === 'compact') {
        return (
          <div className="flex h-full w-full items-center">
            <span
              className="inline-flex min-w-0 items-center gap-2 border px-2.5 py-1.5 text-xs"
              style={field}
            >
              <Calendar className="h-3.5 w-3.5 shrink-0" style={{ color: ACCENT }} />
              <span className="font-semibold">{current}</span>
              <span className="truncate font-mono" style={{ color: MUTED }}>
                {value}
              </span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0" style={{ color: MUTED }} />
            </span>
          </div>
        );
      }
      if (node.variant === 'sidebar') {
        return (
          <div className="flex h-full w-full overflow-hidden border" style={raised}>
            <ul
              className="flex w-[38%] shrink-0 flex-col gap-0.5 border-r p-1.5"
              style={{ borderColor: BORDER }}
            >
              {options.map((opt) => (
                <li
                  key={opt}
                  className="truncate px-2 py-1 text-xs"
                  style={opt === current ? { ...accent, fontWeight: 600 } : { color: TEXT }}
                >
                  {opt}
                </li>
              ))}
            </ul>
            <div className="grid min-w-0 flex-1 grid-cols-7 content-center gap-0.5 p-2 text-center font-mono text-[10px]">
              {Array.from({ length: 28 }, (_, idx) => {
                const day = idx + 2;
                const inRange = day >= 23 && day <= 29;
                const edge = day === 23 || day === 29;
                return (
                  <span
                    key={day}
                    className="py-0.5"
                    style={
                      edge
                        ? { ...accent, borderRadius: 4 }
                        : inRange
                          ? { background: ACCENT_TINT, color: TEXT }
                          : { color: MUTED }
                    }
                  >
                    {day}
                  </span>
                );
              })}
            </div>
          </div>
        );
      }
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1.5" style={{ color: TEXT }}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold">{str(node, 'label', '기간')}</span>
            {valueBox}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {options.map((opt) => (
              <span
                key={opt}
                className="border px-2.5 py-1 text-xs font-medium"
                style={
                  opt === current
                    ? {
                        background: ACCENT_TINT,
                        borderColor: ACCENT,
                        color: ACCENT,
                        borderRadius: 999,
                      }
                    : { ...field, borderRadius: 999 }
                }
              >
                {opt}
              </span>
            ))}
          </div>
        </div>
      );
    }

    case 'data-filter-builder': {
      const conditions = rows(node, 'items', '상태|이(가)|진행 중');
      if (node.variant === 'compact') {
        return (
          <div
            className="flex h-full w-full items-center gap-2 overflow-hidden border px-3"
            style={field}
          >
            <Filter className="h-4 w-4 shrink-0" style={{ color: ACCENT }} />
            <span className="min-w-0 flex-1 truncate text-xs">
              {conditions.map(([f, op, v]) => `${f} ${op} ${v}`).join(' · ')}
            </span>
            <span className="shrink-0 rounded-full px-1.5 text-[10px] font-bold" style={accent}>
              {conditions.length}
            </span>
          </div>
        );
      }
      if (node.variant === 'chips') {
        return (
          <div className="flex h-full w-full flex-wrap content-center items-center gap-1.5">
            <Filter className="h-4 w-4" style={{ color: MUTED }} />
            {conditions.map(([f, op, v]) => (
              <span
                key={`${f}-${v}`}
                className="inline-flex items-center gap-1 border px-2.5 py-1 text-xs"
                style={{ ...field, borderRadius: 999 }}
              >
                <span style={{ color: MUTED }}>{f}</span>
                <span style={{ color: MUTED }}>{op}</span>
                <span className="font-semibold">{v}</span>
                <X className="h-3 w-3" style={{ color: MUTED }} />
              </span>
            ))}
            <span
              className="inline-flex items-center gap-1 px-1.5 text-xs font-semibold"
              style={{ color: ACCENT }}
            >
              <Plus className="h-3.5 w-3.5" />
              {str(node, 'addLabel', '조건 추가')}
            </span>
          </div>
        );
      }
      const cell = (value: string, grow = false) => (
        <span
          className={`inline-flex min-w-0 items-center justify-between gap-1 border px-2 py-1.5 text-xs ${grow ? 'flex-1' : 'w-[28%]'}`}
          style={field}
        >
          <span className="truncate">{value}</span>
          <ChevronDown className="h-3 w-3 shrink-0" style={{ color: MUTED }} />
        </span>
      );
      return (
        <div className="flex h-full w-full flex-col gap-2 overflow-hidden border p-3" style={card}>
          <span className="text-[11px] font-semibold" style={{ color: MUTED }}>
            {str(node, 'matchLabel', '모든 조건에 맞는 것')}
          </span>
          {conditions.map(([f, op, v], idx) => (
            <div key={`${f}-${idx}`} className="flex items-center gap-1.5">
              {cell(f)}
              {cell(op ?? '')}
              {cell(v ?? '', true)}
              <X className="h-3.5 w-3.5 shrink-0" style={{ color: MUTED }} />
            </div>
          ))}
          <div className="mt-auto flex items-center justify-between">
            <span
              className="inline-flex items-center gap-1 text-xs font-semibold"
              style={{ color: ACCENT }}
            >
              <Plus className="h-3.5 w-3.5" />
              {str(node, 'addLabel', '조건 추가')}
            </span>
            <Button label={str(node, 'apply', '적용')} primary />
          </div>
        </div>
      );
    }

    case 'overlay-unsaved-bar': {
      const save = str(node, 'save', '저장');
      const discard = str(node, 'discard', '되돌리기');
      if (node.variant === 'dialog') {
        return (
          <div
            role="alertdialog"
            className="flex h-full w-full flex-col gap-2 border p-4"
            style={raised}
          >
            <span className="flex items-center gap-2 text-sm font-bold">
              <AlertCircle className="h-4 w-4" style={{ color: WARNING }} />
              {str(node, 'title', '저장하지 않고 나갈까요?')}
            </span>
            <span className="text-xs" style={{ color: MUTED }}>
              {str(node, 'text', '')}
            </span>
            <div className="mt-auto flex justify-end gap-2">
              <Button label={discard} danger />
              <Button label={save} primary />
            </div>
          </div>
        );
      }
      const top = node.variant === 'top';
      return (
        <div
          role="status"
          className={`flex h-full w-full items-center gap-2.5 px-3.5 ${top ? '' : 'border'}`}
          style={
            top
              ? { background: WARNING_TINT, color: TEXT, borderRadius: 'var(--bs-radius-sm)' }
              : { ...raised, background: TEXT, color: 'var(--bs-surface)', borderColor: TEXT }
          }
        >
          <AlertCircle className="h-4 w-4 shrink-0" style={{ color: WARNING }} />
          <span className="min-w-0 flex-1 truncate text-xs font-semibold">
            {str(node, 'text', '')}
          </span>
          <span
            className="shrink-0 px-2.5 py-1.5 text-xs font-semibold"
            style={{ color: top ? TEXT : 'var(--bs-surface)' }}
          >
            {discard}
          </span>
          <span className="shrink-0 px-3 py-1.5 text-xs font-bold" style={accent}>
            {save}
          </span>
        </div>
      );
    }

    case 'data-version-history': {
      const versions = rows(node, 'items', '지금 버전|나|방금');
      if (node.variant === 'compare') {
        return (
          <div
            className="flex h-full w-full flex-col gap-2.5 overflow-hidden border p-3.5"
            style={card}
          >
            <span className="flex items-center gap-2 text-sm font-bold">
              <History className="h-4 w-4" style={{ color: ACCENT }} />
              {versions[1]?.[0] ?? versions[0][0]}
            </span>
            <span className="text-[11px]" style={{ color: MUTED }}>
              {`${versions[1]?.[1] ?? ''} · ${versions[1]?.[2] ?? ''}`}
            </span>
            <div className="flex flex-col gap-1 font-mono text-xs">
              <span
                className="px-2 py-1 line-through"
                style={{ background: DANGER_TINT, color: DANGER, borderRadius: 4 }}
              >
                − {str(node, 'before', '')}
              </span>
              <span
                className="px-2 py-1"
                style={{
                  background: 'color-mix(in srgb, var(--bs-success) 14%, transparent)',
                  color: SUCCESS,
                  borderRadius: 4,
                }}
              >
                + {str(node, 'after', '')}
              </span>
            </div>
            <div className="mt-auto">
              <Button label={str(node, 'restore', '이 버전으로 되돌리기')} icon={RotateCcw} />
            </div>
          </div>
        );
      }
      const timeline = node.variant === 'timeline';
      return (
        <ol className="flex h-full w-full flex-col overflow-hidden border p-3" style={card}>
          {versions.map(([what, who, when], idx) => {
            const isCurrent = idx === 0;
            return (
              <li key={`${what}-${idx}`} className="flex min-h-0 flex-1 gap-2.5">
                {timeline && (
                  <span className="flex flex-col items-center pt-1">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full border-2"
                      style={{
                        borderColor: ACCENT,
                        background: isCurrent ? ACCENT : 'var(--bs-surface)',
                      }}
                    />
                    {idx < versions.length - 1 && (
                      <span className="w-px flex-1" style={{ background: BORDER }} />
                    )}
                  </span>
                )}
                <div
                  className={`flex min-w-0 flex-1 items-start justify-between gap-2 pb-2 ${timeline ? '' : 'border-b pt-1.5'}`}
                  style={{ borderColor: BORDER }}
                >
                  <div className="flex min-w-0 flex-col">
                    <span className={`truncate text-xs ${isCurrent ? 'font-bold' : 'font-medium'}`}>
                      {what}
                    </span>
                    <span className="truncate text-[11px]" style={{ color: MUTED }}>
                      {`${who} · ${when}`}
                    </span>
                  </div>
                  {!isCurrent && idx === 1 && (
                    <span className="shrink-0 text-[11px] font-semibold" style={{ color: ACCENT }}>
                      {str(node, 'restore', '되돌리기')}
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      );
    }

    case 'data-activity-log': {
      const events = rows(node, 'items', '나|했어요|대상|방금');
      if (node.variant === 'table') {
        const cols = list(node, 'columns', '누가,무엇을,대상,언제');
        return (
          <div className="flex h-full w-full flex-col overflow-hidden border" style={card}>
            <div
              className="grid shrink-0 border-b px-3 py-2 text-[11px] font-semibold"
              style={{
                gridTemplateColumns: '1fr 1.2fr 1.4fr 0.8fr',
                background: 'var(--bs-surface-muted)',
                borderColor: BORDER,
                color: MUTED,
              }}
            >
              {cols.slice(0, 4).map((c) => (
                <span key={c} className="truncate">
                  {c}
                </span>
              ))}
            </div>
            {events.map(([who, what, target, when], idx) => (
              <div
                key={`${who}-${idx}`}
                className="grid min-h-0 flex-1 items-center border-b px-3 text-xs"
                style={{ gridTemplateColumns: '1fr 1.2fr 1.4fr 0.8fr', borderColor: BORDER }}
              >
                <span className="truncate font-semibold">{who}</span>
                <span className="truncate">{what}</span>
                <span className="truncate" style={{ color: MUTED }}>
                  {target}
                </span>
                <span className="truncate text-[11px]" style={{ color: MUTED }}>
                  {when}
                </span>
              </div>
            ))}
          </div>
        );
      }
      const compact = node.variant === 'compact';
      return (
        <ul
          className={`flex h-full w-full flex-col overflow-hidden ${compact ? '' : 'border p-3'}`}
          style={compact ? undefined : card}
        >
          {events.map(([who, what, target, when], idx) => (
            <li
              key={`${who}-${idx}`}
              className={`flex min-h-0 flex-1 items-center gap-2.5 ${compact ? 'border-b py-1' : ''}`}
              style={{ borderColor: BORDER }}
            >
              {!compact && (
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                  style={{ background: ACCENT_TINT, color: ACCENT }}
                >
                  {who.slice(0, 1)}
                </span>
              )}
              <span className="min-w-0 flex-1 truncate text-xs">
                <span className="font-semibold">{who}</span>
                <span>{` ${what} · `}</span>
                <span className="font-semibold" style={{ color: ACCENT }}>
                  {target}
                </span>
              </span>
              <span className="shrink-0 text-[10px]" style={{ color: MUTED }}>
                {when}
              </span>
            </li>
          ))}
        </ul>
      );
    }

    default:
      return (
        <div className="h-full w-full border p-3 text-xs" style={card}>
          {node.name}
        </div>
      );
  }
}
