import { Check, ChevronRight, Layers, Rocket, Sparkles, Wand2, X } from 'lucide-react';
import { nanoid } from 'nanoid';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import {
  buildPresetScreenArtboard,
  type PresetScreenKind,
} from '@/registry/templates/multiScreenTemplates';
import { createNodeFromCatalog } from '@/registry/templates/starterTemplates';
import { createDefaultDesignSystem, THEME_PRESETS } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type {
  ArtboardDocument,
  ScreenFlowEdge,
  StudioProject,
  TechStackPreset,
} from '@/types/studio';

interface AppArchetype {
  id: string;
  label: string;
  desc: string;
  defaultPreset: 'desktop' | 'mobile';
  defaultTheme: string;
  defaultScreens: PresetScreenKind[];
  defaultName: string;
  defaultDesc: string;
}

const ARCHETYPES: AppArchetype[] = [
  {
    id: 'saas',
    label: 'B2B SaaS 웹앱',
    desc: '대시보드 · 고객 상세 · 설정 워크플로우',
    defaultPreset: 'desktop',
    defaultTheme: 'clean-saas',
    defaultScreens: ['login', 'dashboard', 'detail', 'settings'],
    defaultName: 'NovaMetrics SaaS',
    defaultDesc: '팀의 핵심 KPI와 고객 데이터를 분석·관리하는 클라우드 SaaS 앱',
  },
  {
    id: 'commerce',
    label: '모바일 커머스 앱',
    desc: '390px 모바일 쇼핑 · 상세 · 결제 · 마이페이지',
    defaultPreset: 'mobile',
    defaultTheme: 'warm-commerce',
    defaultScreens: ['login', 'detail', 'checkout', 'profile'],
    defaultName: 'Loom Store 모바일',
    defaultDesc: '큐레이션 상품 탐색부터 간편 결제·주문 추적까지 이어지는 모바일 커머스',
  },
  {
    id: 'ai-product',
    label: 'AI 프로덕트 · 런칭',
    desc: '랜딩 · 요금제 · 온보딩 · 대시보드',
    defaultPreset: 'desktop',
    defaultTheme: 'linear-dark',
    defaultScreens: ['landing', 'pricing', 'onboarding', 'dashboard'],
    defaultName: 'Aether AI Studio',
    defaultDesc: 'AI 자동화 워크플로우를 제공하는 차세대 프로덕트 웹앱',
  },
  {
    id: 'clinic',
    label: '헬스케어 · 예약 서비스',
    desc: '클리닉 포털 · 예약 상세 · 결제',
    defaultPreset: 'desktop',
    defaultTheme: 'clinical-mint',
    defaultScreens: ['landing', 'dashboard', 'detail', 'checkout'],
    defaultName: 'MediFlow 클리닉',
    defaultDesc: '환자 건강 지표 확인과 간편 비대면 진료 예약 포털',
  },
  {
    id: 'hr-intranet',
    label: 'HR 인트라넷 · 사내 포털',
    desc: '로그인 · 근태 대시보드 · 인박스 · 설정',
    defaultPreset: 'desktop',
    defaultTheme: 'cobalt-enterprise',
    defaultScreens: ['login', 'dashboard', 'inbox', 'settings'],
    defaultName: 'PeopleGrid HR',
    defaultDesc: '출퇴근·휴가 신청·전자결재와 사내 커뮤니케이션을 통합한 워크스페이스',
  },
  {
    id: 'pet-local',
    label: '반려동물 · 로컬 예약 앱',
    desc: '온보딩 · 상세 예약 · 결제 · 마이페이지',
    defaultPreset: 'mobile',
    defaultTheme: 'pet-butter',
    defaultScreens: ['onboarding', 'detail', 'checkout', 'profile'],
    defaultName: '포우케어 (PawCare)',
    defaultDesc: '반려동물 건강수첩 기록과 동물병원·미용 원클릭 예약 모바일 앱',
  },
  {
    id: 'team-docs',
    label: '개발자 · 팀 문서 위키',
    desc: '랜딩 · 3단 문서 위키 · 요금제 · 상태 페이지',
    defaultPreset: 'desktop',
    defaultTheme: 'notion-minimal',
    defaultScreens: ['landing', 'docs', 'pricing', 'status-error'],
    defaultName: 'KubeDocs 포털',
    defaultDesc: '제품 가이드, API 레퍼런스, 시스템 가동률을 한곳에 모은 문서 포털',
  },
  {
    id: 'legal-pro',
    label: '법률 · 세무 전문 상담',
    desc: '소개 랜딩 · 사건 상세 · 인박스 · 결제',
    defaultPreset: 'desktop',
    defaultTheme: 'legal-navy',
    defaultScreens: ['landing', 'detail', 'inbox', 'checkout'],
    defaultName: '로펌 정율',
    defaultDesc: '전문 분야별 변호사 매칭과 비대면 상담 예약을 제공하는 법률 포털',
  },
];

const SCREEN_CHOICES: Array<{ kind: PresetScreenKind; label: string; route: string }> = [
  { kind: 'landing', label: '랜딩 홈', route: '/' },
  { kind: 'login', label: '로그인 / 가입', route: '/login' },
  { kind: 'onboarding', label: '온보딩 · 웰컴', route: '/onboarding' },
  { kind: 'dashboard', label: '메인 대시보드', route: '/dashboard' },
  { kind: 'detail', label: '상세 페이지', route: '/detail' },
  { kind: 'pricing', label: '요금제 · 플랜', route: '/pricing' },
  { kind: 'checkout', label: '장바구니 / 결제', route: '/checkout' },
  { kind: 'profile', label: '마이페이지 · 프로필', route: '/profile' },
  { kind: 'inbox', label: '메시지 · 인박스', route: '/inbox' },
  { kind: 'docs', label: '문서 · 가이드 위키', route: '/docs' },
  { kind: 'settings', label: '워크스페이스 설정', route: '/settings' },
  { kind: 'status-error', label: '상태 · 점검 / 404', route: '/status' },
  { kind: 'mobile-pair', label: '모바일 반응형 뷰 (390px)', route: '/mobile' },
];

export function ProjectKickoffWizardModal() {
  const open = useCanvasSessionStore((s) => s.kickoffWizardOpen);
  const setOpen = useCanvasSessionStore((s) => s.setKickoffWizardOpen);
  const setCanvasViewMode = useCanvasSessionStore((s) => s.setCanvasViewMode);
  const loadProject = useStudioStore((s) => s.loadProject);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [archetypeId, setArchetypeId] = useState<string>('saas');
  const [projectName, setProjectName] = useState('NovaMetrics SaaS');
  const [projectDesc, setProjectDesc] = useState(
    '팀의 핵심 KPI와 고객 데이터를 분석·관리하는 클라우드 SaaS 앱',
  );
  const [devicePreset, setDevicePreset] = useState<'desktop' | 'mobile'>('desktop');
  const [themeId, setThemeId] = useState('clean-saas');
  const [selectedScreens, setSelectedScreens] = useState<PresetScreenKind[]>([
    'login',
    'dashboard',
    'detail',
    'settings',
  ]);
  const [techStack, setTechStack] = useState<TechStackPreset>('react-tailwind-shadcn');
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  if (!open) return null;

  const selectArchetype = (arc: AppArchetype) => {
    setArchetypeId(arc.id);
    setProjectName(arc.defaultName);
    setProjectDesc(arc.defaultDesc);
    setDevicePreset(arc.defaultPreset);
    setThemeId(arc.defaultTheme);
    setSelectedScreens([...arc.defaultScreens]);
  };

  const toggleScreen = (kind: PresetScreenKind) => {
    setSelectedScreens((prev) =>
      prev.includes(kind)
        ? prev.length > 1
          ? prev.filter((k) => k !== kind)
          : prev
        : [...prev, kind],
    );
  };

  const handleGenerate = () => {
    const builtBoards: ArtboardDocument[] = [];
    for (const kind of selectedScreens) {
      const ab = buildPresetScreenArtboard(kind, builtBoards, createNodeFromCatalog, {
        preset: kind === 'mobile-pair' ? 'mobile' : devicePreset,
        brand: projectName.trim() || 'Modu App',
      });
      if (builtBoards.length === 0) ab.isEntryScreen = true;
      builtBoards.push(ab);
    }

    // Auto-wire sequential screen flows between adjacent screens (using primary CTA or screen edge)
    const flows: ScreenFlowEdge[] = [];
    for (let i = 0; i < builtBoards.length - 1; i++) {
      const fromAb = builtBoards[i];
      const toAb = builtBoards[i + 1];
      const ctaNode = Object.values(fromAb.nodes).find(
        (n) =>
          n.componentType === 'btn-primary' ||
          n.componentType === 'mkt-auth-card' ||
          n.componentType === 'mkt-hero-centered',
      );
      flows.push({
        id: `sf-${nanoid(7)}`,
        fromArtboardId: fromAb.id,
        fromNodeId: ctaNode?.id ?? '*',
        toArtboardId: toAb.id,
        trigger: 'click',
        transition: 'slide-left',
        label: `${fromAb.name} → ${toAb.name}`,
      });
    }

    const artboardsRecord: Record<string, ArtboardDocument> = {};
    builtBoards.forEach((ab) => {
      artboardsRecord[ab.id] = ab;
    });

    const generated: StudioProject = {
      schemaVersion: '2.0.0',
      id: `proj-${nanoid(8)}`,
      name: projectName.trim() || '새 프로덕트 앱',
      description: projectDesc.trim(),
      targetAudience: '일반 및 프로덕트 실무 사용자',
      techStack,
      activeArtboardId: builtBoards[0].id,
      artboards: artboardsRecord,
      screenFlows: flows,
      designSystem: createDefaultDesignSystem(themeId),
      snapshots: [],
      updatedAt: new Date().toISOString(),
    };

    loadProject(generated);
    setOpen(false);
    setStep(1);
    setCanvasViewMode(builtBoards.length > 1 ? 'flow-map' : 'focus');
    navigate(`/studio/${generated.id}`);
    toast.success(
      `"${generated.name}" (${builtBoards.length}개 화면 · ${flows.length}개 플로우)이 생성되었습니다!`,
    );
  };

  return (
    <div
      data-kickoff-wizard="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="60초 앱 기획 마법사"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: 'var(--studio-shadow-popover)' }}
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-card border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] text-[var(--studio-text)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--studio-border)] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-ui bg-[var(--studio-component)]/15 text-[var(--studio-component)]">
              <Wand2 className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-ui-md font-bold">60초 프론트엔드 앱 기획 마법사</h2>
              <p className="text-ui-sm text-[var(--studio-text-muted)]">
                초보자도 3단계 선택만으로 멀티 스크린 앱·테마·플로우를 자동 구성합니다.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-[8px] p-1.5 text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 border-b border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-5 py-2 text-ui-sm">
          {(
            [
              [1, '1. 앱 유형 · 기획'],
              [2, '2. 디자인 시스템 무드'],
              [3, '3. 화면 구성 · 기술 스택'],
            ] as const
          ).map(([n, lbl]) => (
            <button
              key={n}
              type="button"
              onClick={() => setStep(n)}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold transition ${
                step === n
                  ? 'bg-[var(--studio-accent)] text-white'
                  : step > n
                    ? 'bg-[var(--studio-socket-soft)] text-[var(--studio-socket)]'
                    : 'text-[var(--studio-text-muted)]'
              }`}
            >
              {step > n && <Check className="h-3.5 w-3.5" />}
              <span>{lbl}</span>
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2.5">
                {ARCHETYPES.map((arc) => {
                  const active = archetypeId === arc.id;
                  return (
                    <button
                      key={arc.id}
                      type="button"
                      onClick={() => selectArchetype(arc)}
                      className={`flex flex-col gap-1 rounded-card border p-3.5 text-left transition ${
                        active
                          ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)]'
                          : 'border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] hover:border-[var(--studio-border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-ui-sm font-bold">{arc.label}</span>
                        <span className="rounded-[6px] bg-[var(--studio-elevated)] px-1.5 py-0.5 font-mono text-ui-xs text-[var(--studio-text-muted)]">
                          {arc.defaultPreset === 'mobile' ? '390px 모바일' : '1280px 웹'}
                        </span>
                      </div>
                      <p className="text-ui-sm text-[var(--studio-text-muted)]">{arc.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="text-ui-sm font-semibold text-[var(--studio-text-secondary)]">
                    프로젝트 이름
                  </span>
                  <input
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className="h-8 w-full rounded-ui border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-2.5 text-ui-sm focus:border-[var(--studio-accent)] focus:outline-none"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-ui-sm font-semibold text-[var(--studio-text-secondary)]">
                    기본 뷰포트
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ['desktop', '데스크톱 (1280px)'],
                        ['mobile', '모바일 (390px)'],
                      ] as const
                    ).map(([v, l]) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setDevicePreset(v)}
                        className={`h-8 rounded-ui border text-ui-sm font-semibold ${
                          devicePreset === v
                            ? 'border-[var(--studio-accent)] bg-[var(--studio-accent)] text-white'
                            : 'border-[var(--studio-border)] bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)]'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-ui-sm font-semibold text-[var(--studio-text-secondary)]">
                  한 줄 서비스 설명 (AI 프롬프트 & README 자동 반영)
                </span>
                <textarea
                  rows={2}
                  value={projectDesc}
                  onChange={(e) => setProjectDesc(e.target.value)}
                  className="w-full rounded-ui border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-2.5 text-ui-sm focus:border-[var(--studio-accent)] focus:outline-none"
                />
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <div className="text-ui-sm font-semibold text-[var(--studio-text-secondary)]">
                서비스 성격에 어울리는 {THEME_PRESETS.length}종 디자인 시스템 중 하나를 선택하세요
                (언제든 변경 가능)
              </div>
              <div className="grid grid-cols-3 gap-2">
                {THEME_PRESETS.map((preset) => {
                  const active = themeId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setThemeId(preset.id)}
                      className={`flex flex-col gap-1.5 rounded-card border p-2.5 text-left transition ${
                        active
                          ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)] ring-1 ring-[var(--studio-accent)]'
                          : 'border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] hover:border-[var(--studio-border-strong)]'
                      }`}
                    >
                      <div className="flex items-center gap-1">
                        {[
                          preset.palette.background,
                          preset.palette.surface,
                          preset.palette.accent,
                          preset.palette.textPrimary,
                        ].map((hex, i) => (
                          <span
                            key={i}
                            className="h-4 w-4 rounded-full border border-black/20"
                            style={{ background: hex }}
                          />
                        ))}
                      </div>
                      <div className="text-ui-sm font-bold">{preset.koName}</div>
                      <div className="line-clamp-1 text-ui-xs text-[var(--studio-text-muted)]">
                        {preset.mood}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-ui-sm font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Layers className="h-4 w-4 text-[var(--studio-accent)]" />
                    자동 생성할 화면 선택 ({selectedScreens.length}개 선택됨)
                  </span>
                  <span className="text-ui-xs text-[var(--studio-text-muted)]">
                    선택한 순서대로 화면 플로우가 자동 연결됩니다
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {SCREEN_CHOICES.map((sc) => {
                    const checked = selectedScreens.includes(sc.kind);
                    return (
                      <button
                        key={sc.kind}
                        type="button"
                        onClick={() => toggleScreen(sc.kind)}
                        className={`flex items-center justify-between rounded-ui border px-4 py-3 text-left text-ui-sm transition ${
                          checked
                            ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)]'
                            : 'border-[var(--studio-border)] bg-[var(--studio-surface-subtle)]'
                        }`}
                      >
                        <div>
                          <div className="font-semibold">{sc.label}</div>
                          <div className="font-mono text-ui-xs text-[var(--studio-text-muted)]">
                            {sc.route}
                          </div>
                        </div>
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-[6px] border ${
                            checked
                              ? 'border-[var(--studio-accent)] bg-[var(--studio-accent)] text-white'
                              : 'border-[var(--studio-border-strong)]'
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block space-y-1">
                <span className="text-ui-sm font-semibold text-[var(--studio-text-secondary)]">
                  최종 코드 내보내기 타겟 스택
                </span>
                <select
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value as TechStackPreset)}
                  className="h-8 w-full rounded-ui border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-2.5 text-ui-sm focus:border-[var(--studio-accent)] focus:outline-none"
                >
                  <option value="react-tailwind-shadcn">
                    React 19 + Tailwind CSS v4 + shadcn/ui (권장)
                  </option>
                  <option value="nextjs-tailwind">Next.js App Router + Tailwind v4</option>
                  <option value="vue-tailwind">Vue 3 + Tailwind CSS</option>
                  <option value="html-css">Semantic HTML5 + Modern CSS</option>
                  <option value="flutter">Flutter (Material 3)</option>
                  <option value="swiftui">SwiftUI (iOS HIG)</option>
                </select>
              </label>

              <div className="flex items-center gap-2 rounded-ui border border-[var(--studio-socket)]/35 bg-[var(--studio-socket-soft)] p-2.5 text-ui-sm text-[var(--studio-socket)]">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>
                  생성 즉시 <strong>멀티 스크린 플로우 맵</strong>이 열리며, 우측 상단{' '}
                  <strong>Play</strong> 버튼으로 앱을 직접 눌러보고{' '}
                  <strong>실행 가능한 React 코드 + AI 스킬 패키지</strong>로 내보낼 수 있습니다.
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-5 py-3">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
            className="rounded-ui border border-[var(--studio-border)] px-3 py-1.5 text-ui-sm font-semibold text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] disabled:opacity-30"
          >
            ← 이전
          </button>
          <div className="flex items-center gap-2">
            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
                className="flex items-center gap-1 rounded-ui bg-[var(--studio-accent)] px-4 py-1.5 text-ui-sm font-bold text-white hover:bg-[var(--studio-accent-hover)]"
              >
                <span>다음 단계</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                data-wizard-generate="true"
                onClick={handleGenerate}
                className="flex items-center gap-1.5 rounded-ui bg-[var(--studio-accent)] px-4 py-1.5 text-ui-sm font-bold text-white hover:bg-[var(--studio-accent-hover)]"
              >
                <Rocket className="h-4 w-4" />
                <span>{selectedScreens.length}화면 멀티 앱 즉시 생성</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
