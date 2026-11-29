import {
  ArrowRight,
  Monitor,
  RefreshCw,
  Smartphone,
  Sparkles,
  Tablet,
  Wand2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { ArtboardThumbnail } from '@/components/preview/StaticArtboard';
import { getEntryArtboard } from '@/components/preview/templatePreview';
import {
  type SynthesizedVariant,
  synthesizeFourVariants,
} from '@/engines/auto-apply/instantSynthesizer';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

const EXAMPLE_PROMPTS = [
  '바이브코딩 AI 앱 빌더 · 실시간 코드 프리뷰 웹앱',
  '슬랙 스타일 팀 채널 채팅 · 스레드 협업 웹앱',
  '노션 스타일 타임블록 캘린더 · 투두 플래너 웹앱',
  '노코드 설문 · 폼 빌더 및 화이트보드 협업 툴',
  '성수동 스페셜티 카페 원두 구독 및 테이블 예약 웹',
  '20대 여성 타겟 비건 뷰티 쇼핑몰 모바일 앱',
  '강남 1:1 필라테스 스튜디오 수업 예약 모바일 앱',
  'B2B SaaS 매출 분석 대시보드 및 어드민',
  'AI 에이전트 스타트업 다크 모드 제품 런칭 랜딩',
  '치과 · 피부과 비대면 진료 예약 포털',
  '개인 구독비 · 가계부 자산 관리 모바일 앱',
  '반려동물 건강수첩 · 동물병원 예약 모바일 앱',
  '스페셜티 카페 무인 주문 태블릿 키오스크',
  '웹 DB 테이블 · SQL 쿼리 스튜디오 개발자 웹앱',
];

/**
 * 1-Line Prompt -> 4 Distinct Complete Design Variants (100% Local-First, < 15ms).
 * Supports smooth Korean IME typing, real seed-based remixing, transparent intent feedback,
 * and awaited IndexedDB persistence before navigating into the studio.
 */
export function InstantDesignModal() {
  const open = useCanvasSessionStore((s) => s.instantDesignModalOpen);
  const setOpen = useCanvasSessionStore((s) => s.setInstantDesignModalOpen);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setCanvasViewMode = useCanvasSessionStore((s) => s.setCanvasViewMode);
  const triggerFitViewport = useCanvasSessionStore((s) => s.triggerFitViewport);

  const importProject = useStudioStore((s) => s.importProject);
  const navigate = useNavigate();

  const [draftPrompt, setDraftPrompt] = useState(EXAMPLE_PROMPTS[0]);
  const [committedPrompt, setCommittedPrompt] = useState(EXAMPLE_PROMPTS[0]);
  const [customBrand, setCustomBrand] = useState('');
  const [device, setDevice] = useState<'auto' | 'desktop' | 'tablet' | 'mobile'>('auto');
  const [seedNonce, setSeedNonce] = useState(0);
  const [pickingId, setPickingId] = useState<string | null>(null);
  const isComposingRef = useRef(false);

  // Debounce live synthesis while typing so Korean IME never stutters
  useEffect(() => {
    if (!open) return;
    if (isComposingRef.current) return;
    const timer = window.setTimeout(() => {
      setCommittedPrompt(draftPrompt);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [draftPrompt, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const trimmedBrand = customBrand.trim();

  const variants = useMemo<SynthesizedVariant[]>(() => {
    if (!open) return [];
    const effectivePrompt = committedPrompt.trim() || EXAMPLE_PROMPTS[0];
    return synthesizeFourVariants(effectivePrompt, {
      device,
      seed: seedNonce,
      brandKit: trimmedBrand ? { brandName: trimmedBrand } : undefined,
    });
  }, [open, committedPrompt, device, seedNonce, trimmedBrand]);

  if (!open) return null;

  const primaryMeta = variants[0];

  const handleSubmitPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    setCommittedPrompt(draftPrompt);
    setSeedNonce((n) => n + 1);
  };

  const handleApplyExample = (ex: string) => {
    setDraftPrompt(ex);
    setCommittedPrompt(ex);
    setSeedNonce(0);
  };

  const handleRemix = () => {
    setCommittedPrompt(draftPrompt);
    setSeedNonce((n) => n + 1);
  };

  const handlePickVariant = async (variant: SynthesizedVariant) => {
    if (pickingId) return;
    setPickingId(variant.id);
    try {
      const savedId = await importProject(variant.project);
      const screenCount = Object.keys(variant.project.artboards).length;
      setOpen(false);
      selectOnly(null);
      setCanvasViewMode('focus');
      triggerFitViewport();
      navigate(`/studio/${savedId}`);
      toast.success(
        `"${variant.label}" 시안(${screenCount}화면)을 열었습니다! 글자와 섹션을 자유롭게 수정하세요.`,
      );
    } catch {
      toast.error('시안을 불러오는 중 문제가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setPickingId(null);
    }
  };

  return (
    <div
      data-instant-design-modal="true"
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="한 줄 입력 4안 자동 조합"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: 'var(--studio-shadow-popover)' }}
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] text-[var(--studio-text)]"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[var(--studio-border)] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--studio-accent-soft)] text-[var(--studio-accent)]">
              <Wand2 className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-[14.5px] font-bold">한 줄 입력 → 시안 4안 즉시 자동 조합</h2>
              <p className="text-[11px] text-[var(--studio-text-muted)]">
                만들고 싶은 웹앱·랜딩·모바일 앱을 한 줄로 적으면 구조·쉘·배색이 다른 4가지 시안을
                즉시 제안합니다.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="닫기"
            className="rounded-md p-1.5 text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Prompt Input & Controls */}
        <form
          onSubmit={handleSubmitPrompt}
          className="shrink-0 space-y-2.5 border-b border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-5 py-3.5"
        >
          <div className="flex flex-col gap-2 lg:flex-row">
            <div className="relative flex-1">
              <Sparkles className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[var(--studio-accent)]" />
              <input
                value={draftPrompt}
                onChange={(e) => setDraftPrompt(e.target.value)}
                onCompositionStart={() => {
                  isComposingRef.current = true;
                }}
                onCompositionEnd={(e) => {
                  isComposingRef.current = false;
                  setCommittedPrompt(e.currentTarget.value);
                }}
                placeholder="예: 슬랙 스타일 팀 채팅 협업 웹앱 / 강남 필라테스 예약 모바일 앱"
                aria-label="만들고 싶은 화면 한 줄 설명"
                className="h-10 w-full rounded-[9px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] pr-3 pl-9 text-[13px] font-medium text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:outline-none"
              />
            </div>

            <input
              value={customBrand}
              onChange={(e) => setCustomBrand(e.target.value)}
              placeholder="브랜드명 (선택)"
              aria-label="브랜드명 선택 입력"
              className="h-10 w-full rounded-[9px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 text-[12px] font-medium text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:border-[var(--studio-accent)] focus:outline-none lg:w-36"
            />

            <div className="flex shrink-0 items-center gap-1 rounded-[9px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-1 text-[11px] font-semibold">
              {(
                [
                  ['auto', '자동'],
                  ['desktop', '웹'],
                  ['tablet', '태블릿'],
                  ['mobile', '모바일'],
                ] as const
              ).map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDevice(id)}
                  className={`flex h-7 items-center gap-1 rounded-[6px] px-2.5 transition ${
                    device === id
                      ? 'bg-[var(--studio-accent)] text-white'
                      : 'text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
                  }`}
                >
                  {id === 'desktop' && <Monitor className="h-3 w-3" />}
                  {id === 'tablet' && <Tablet className="h-3 w-3" />}
                  {id === 'mobile' && <Smartphone className="h-3 w-3" />}
                  <span>{lbl}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleRemix}
              className="flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-[9px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] px-3.5 text-[11.5px] font-bold hover:border-[var(--studio-accent)] hover:text-[var(--studio-accent)]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>다시 조합</span>
            </button>
          </div>

          {/* Live Parsed Intent Bar + Quick Example Chips */}
          {primaryMeta && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-[var(--studio-text-muted)]">인식 결과:</span>
                <span className="rounded bg-[var(--studio-surface)] px-2 py-0.5 font-semibold text-[var(--studio-text)]">
                  {primaryMeta.industryLabel}
                </span>
                <span className="rounded bg-[var(--studio-accent-soft)] px-2 py-0.5 font-semibold text-[var(--studio-accent)]">
                  {primaryMeta.goalLabel}
                </span>
                <span className="rounded bg-[var(--studio-surface)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--studio-text-secondary)]">
                  {primaryMeta.device === 'mobile'
                    ? '모바일 390px'
                    : primaryMeta.device === 'tablet'
                      ? '태블릿 1024px'
                      : '웹 1280px'}
                </span>
              </div>
              <span className="font-mono text-[10.5px] text-[var(--studio-text-muted)]">
                시안 조합 #{seedNonce + 1} · 브랜드: {primaryMeta.brandName}
              </span>
            </div>
          )}

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="shrink-0 text-[10.5px] font-semibold text-[var(--studio-text-muted)]">
              예시:
            </span>
            {EXAMPLE_PROMPTS.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => handleApplyExample(ex)}
                className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] font-medium transition ${
                  draftPrompt === ex
                    ? 'bg-[var(--studio-accent-soft)] font-semibold text-[var(--studio-accent)]'
                    : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
                }`}
              >
                {ex.slice(0, 22)}
                {ex.length > 22 ? '…' : ''}
              </button>
            ))}
          </div>
        </form>

        {/* 4 Live Visual Variant Cards */}
        <div className="grid min-h-0 flex-1 auto-rows-max grid-cols-1 gap-3.5 overflow-y-auto p-4 sm:grid-cols-2">
          {variants.map((v) => {
            const entry = getEntryArtboard(v.project);
            const screenCount = Object.keys(v.project.artboards).length;
            const isMobile = entry?.preset === 'mobile';
            const busy = pickingId === v.id;

            return (
              <div
                key={`${v.id}-${seedNonce}`}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] transition hover:border-[var(--studio-accent)]"
              >
                {/* Clean Meta Header Strip */}
                <div className="flex items-center justify-between gap-2 border-b border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 py-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-[5px] bg-[var(--studio-accent-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--studio-accent)]">
                      {v.badge}
                    </span>
                    <span className="rounded-[4px] border border-[var(--studio-border)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--studio-text-muted)]">
                      {v.shellLabel}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--studio-text-muted)]">
                    {v.device === 'mobile'
                      ? '모바일 390px'
                      : v.device === 'tablet'
                        ? '태블릿 1024px'
                        : '웹 1280px'}{' '}
                    · {screenCount}화면
                  </span>
                </div>

                <button
                  type="button"
                  disabled={Boolean(pickingId)}
                  onClick={() => void handlePickVariant(v)}
                  aria-label={`${v.label} 시안 선택하여 편집`}
                  className={`relative block w-full cursor-pointer border-b border-[var(--studio-border)] bg-[var(--studio-canvas)] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--studio-accent)] ${
                    isMobile ? 'px-10 py-3' : ''
                  }`}
                >
                  {entry && (
                    <div
                      aria-hidden="true"
                      className={
                        isMobile
                          ? 'pointer-events-none mx-auto max-w-[188px] overflow-hidden rounded-[18px] border-2 border-[var(--studio-border-strong)] shadow-md'
                          : 'pointer-events-none'
                      }
                    >
                      <ArtboardThumbnail
                        artboard={entry}
                        designSystem={v.project.designSystem}
                        aspect={isMobile ? 1.08 : 0.52}
                        fit="width"
                      />
                    </div>
                  )}
                </button>

                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                  <div className="min-w-0">
                    <div className="truncate text-[12.5px] font-bold">{v.label}</div>
                    <div className="mt-0.5 truncate text-[10.5px] text-[var(--studio-text-muted)]">
                      {v.themeName} · {v.subtitle}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={Boolean(pickingId)}
                    onClick={() => void handlePickVariant(v)}
                    className="flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-[7px] bg-[var(--studio-accent)] px-3 text-[11.5px] font-bold text-white transition hover:bg-[var(--studio-accent-hover)] disabled:opacity-60"
                  >
                    <span>{busy ? '여는 중…' : '이 시안 선택'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
