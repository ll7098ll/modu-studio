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
import { useEffect, useMemo, useState } from 'react';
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
  '성수동 스페셜티 카페 원두 구독 및 테이블 예약 웹',
  '20대 여성 타겟 비건 뷰티 쇼핑몰 모바일 앱',
  '강남 1:1 필라테스 스튜디오 수업 예약 모바일 앱',
  'B2B SaaS 매출 분석 대시보드 및 어드민',
  'AI 에이전트 스타트업 다크 모드 제품 런칭 랜딩',
  '프로덕트 디자이너 포트폴리오 및 프로젝트 의뢰 페이지',
  '치과 · 피부과 비대면 진료 예약 포털',
  '핀테크 간편 송금 및 자산 관리 모바일 앱',
  '반려동물 건강수첩 · 동물병원 예약 모바일 앱',
  '모바일 청첩장 · 웨딩 RSVP 및 식순 안내',
  '중견기업 HR 근태 · 휴가 · 전자결재 사내 인트라넷',
  '스페셜티 카페 무인 주문 태블릿 키오스크',
  '법률 · 세무 전문 변호사 1:1 온라인 상담 포털',
  'e스포츠 토너먼트 대진표 · 라이브 스트리밍 앱',
];

/**
 * 1-Line Prompt -> 4 Distinct Complete Design Variants (100% Local-First, < 15ms).
 * Users describe what they want in one Korean sentence and pick from 4 visual proposals.
 */
export function InstantDesignModal() {
  const open = useCanvasSessionStore((s) => s.instantDesignModalOpen);
  const setOpen = useCanvasSessionStore((s) => s.setInstantDesignModalOpen);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setCanvasViewMode = useCanvasSessionStore((s) => s.setCanvasViewMode);
  const triggerFitViewport = useCanvasSessionStore((s) => s.triggerFitViewport);

  const loadProject = useStudioStore((s) => s.loadProject);
  const currentBrandKit = useStudioStore((s) => s.project.brandKit);
  const navigate = useNavigate();

  const [prompt, setPrompt] = useState(EXAMPLE_PROMPTS[0]);
  const [device, setDevice] = useState<'auto' | 'desktop' | 'tablet' | 'mobile'>('auto');
  const [seedNonce, setSeedNonce] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const variants = useMemo<SynthesizedVariant[]>(() => {
    if (!open) return [];
    const effectivePrompt = seedNonce > 0 ? `${prompt} ` : prompt;
    return synthesizeFourVariants(effectivePrompt, {
      device,
      brandKit: currentBrandKit ? { brandName: currentBrandKit.brandName } : undefined,
    });
  }, [open, prompt, device, seedNonce, currentBrandKit]);

  if (!open) return null;

  const handlePickVariant = (variant: SynthesizedVariant) => {
    loadProject(variant.project);
    setOpen(false);
    selectOnly(null);
    setCanvasViewMode('focus');
    triggerFitViewport();
    navigate(`/studio/${variant.project.id}`);
    toast.success(`"${variant.label}" 시안을 불러왔습니다! 글자와 섹션을 자유롭게 수정하세요.`);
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
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] text-[var(--studio-text)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--studio-border)] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--studio-accent-soft)] text-[var(--studio-accent)]">
              <Wand2 className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-[14.5px] font-bold">한 줄 입력 → 시안 4안 즉시 자동 조합</h2>
              <p className="text-[11px] text-[var(--studio-text-muted)]">
                만들고 싶은 화면을 편하게 적으면 업종·구조·배색이 다른 4가지 완성 시안을 0.1초 만에
                제안합니다.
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

        {/* Prompt Input & Device Controls */}
        <div className="space-y-2.5 border-b border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-5 py-3.5">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Sparkles className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[var(--studio-accent)]" />
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="예: 강남 필라테스 스튜디오 예약 모바일 앱, 따뜻하고 깔끔하게"
                className="h-10 w-full rounded-[9px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] pr-3 pl-9 text-[13px] font-medium text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:outline-none"
              />
            </div>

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
              onClick={() => setSeedNonce((n) => n + 1)}
              className="flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-[9px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 text-[11.5px] font-semibold hover:border-[var(--studio-accent)]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>다시 조합</span>
            </button>
          </div>

          {/* Quick Example Chips (single clean scrollable row so cards stay above the fold) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="shrink-0 text-[10.5px] font-semibold text-[var(--studio-text-muted)]">
              예시:
            </span>
            {EXAMPLE_PROMPTS.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setPrompt(ex)}
                className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] font-medium transition ${
                  prompt === ex
                    ? 'bg-[var(--studio-accent-soft)] font-semibold text-[var(--studio-accent)]'
                    : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
                }`}
              >
                {ex.slice(0, 22)}
                {ex.length > 22 ? '…' : ''}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Live Visual Variant Cards */}
        <div className="grid flex-1 grid-cols-1 gap-3.5 overflow-y-auto p-4 sm:grid-cols-2">
          {variants.map((v) => {
            const entry = getEntryArtboard(v.project);
            const screenCount = Object.keys(v.project.artboards).length;
            return (
              <div
                key={v.id}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] transition hover:border-[var(--studio-accent)]"
              >
                {/* Clean Meta Header Strip (never covers preview navbar CTA) */}
                <div className="flex items-center justify-between gap-2 border-b border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 py-1.5">
                  <span className="rounded-[5px] bg-[var(--studio-accent-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--studio-accent)]">
                    {v.badge}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--studio-text-muted)]">
                    {v.device === 'mobile'
                      ? '모바일 390px'
                      : v.device === 'tablet'
                        ? '태블릿 1024px'
                        : '웹 1280px'}{' '}
                    · {screenCount}화면
                  </span>
                </div>

                <div className="relative border-b border-[var(--studio-border)] bg-[var(--studio-canvas)]">
                  {entry && (
                    <ArtboardThumbnail
                      artboard={entry}
                      designSystem={v.project.designSystem}
                      aspect={0.46}
                      fit={entry.preset === 'mobile' ? 'contain' : 'width'}
                    />
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                  <div className="min-w-0">
                    <div className="truncate text-[12.5px] font-bold">{v.label}</div>
                    <div className="mt-0.5 truncate text-[10.5px] text-[var(--studio-text-muted)]">
                      {v.themeName} · {v.subtitle}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePickVariant(v)}
                    className="flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-[7px] bg-[var(--studio-accent)] px-3 text-[11.5px] font-bold text-white transition hover:bg-[var(--studio-accent-hover)]"
                  >
                    <span>선택</span>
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
