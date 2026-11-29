import { getChoseong } from 'es-hangul';
import {
  ArrowRight,
  ChevronDown,
  Eye,
  GitBranch,
  Layers,
  Monitor,
  Search,
  Smartphone,
  Sparkles,
  Tablet,
  Wand2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { SiteDialog } from '@/components/layout/SiteDialog';
import {
  btnPrimary,
  btnSecondary,
  chip,
  inputBase,
  pageLead,
  pageTitle,
  siteContainer,
  TECH_STACK_LABELS,
} from '@/components/layout/siteUi';
import { ArtboardThumbnail } from '@/components/preview/StaticArtboard';
import {
  countBlocks,
  getOrderedArtboards,
  getTemplatePreviewProject,
  type TemplateFacet,
  templateMatchesFacet,
} from '@/components/preview/templatePreview';
import { LazyTemplateThumbnail } from '@/components/workbench/LazyVisibleThumbnail';
import { createDefaultBrandKit, INDUSTRY_CONTENT_PACKS } from '@/engines/auto-apply/brandKit';
import type { ScreenLayoutShell } from '@/registry/templates/composeTemplate';
import { STARTER_TEMPLATES, type StarterTemplate } from '@/registry/templates/starterTemplates';
import { getThemePreset } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { BrandKitConfig } from '@/types/studio';

const FACETS: Array<{ id: TemplateFacet; label: string }> = [
  { id: 'all', label: '전체' },
  { id: 'webapp-productivity', label: '협업 · 생산성 웹앱' },
  { id: 'webapp-studio', label: '에디터 · 빌더 툴' },
  { id: 'ai-dev', label: 'AI · 바이브코딩 · 개발' },
  { id: 'landing', label: '랜딩 · 소개' },
  { id: 'mobile', label: '모바일 앱 (390px)' },
  { id: 'dashboard', label: '대시보드 · 어드민' },
  { id: 'commerce', label: '쇼핑몰 · 상세페이지' },
  { id: 'local-booking', label: '카페 · 병원 · 예약' },
  { id: 'tablet-kiosk', label: '태블릿 · 키오스크' },
  { id: 'auth-system', label: '인증 · 온보딩 · 시스템' },
  { id: 'portfolio', label: '포트폴리오 · 위키' },
  { id: 'flow', label: '멀티스크린 플로우' },
  { id: 'event-community', label: '이벤트 · 커뮤니티' },
];

const SHELL_BADGE_LABEL: Partial<Record<ScreenLayoutShell, string>> = {
  'sidebar-left': '사이드바',
  'icon-rail': '아이콘 레일',
  'facet-sidebar': '필터 2단',
  'docs-toc': '3단 위키',
  'split-screen': '분할 화면',
  'tablet-pos': 'POS 2단',
  'app-3pane': '3단 앱',
  'studio-workbench': '스튜디오',
  'ai-canvas': 'AI 캔버스',
  'ide-workbench': 'IDE 분할',
  'player-app': '플레이어',
};

const SHELL_FILTER_OPTIONS: Array<{ id: 'all' | ScreenLayoutShell; label: string }> = [
  { id: 'all', label: '전체 레이아웃 쉘' },
  { id: 'app-3pane', label: '3단 앱 (채팅·메일·캘린더)' },
  { id: 'studio-workbench', label: '스튜디오 워크벤치 (에디터·빌더)' },
  { id: 'ai-canvas', label: 'AI 캔버스 (채팅+프리뷰)' },
  { id: 'ide-workbench', label: 'IDE 분할 (SQL·API·코드)' },
  { id: 'player-app', label: '하단 고정 플레이어 앱' },
  { id: 'sidebar-left', label: '좌측 사이드바' },
  { id: 'split-screen', label: '좌우 분할 화면' },
  { id: 'docs-toc', label: '3단 문서 위키 (TOC)' },
];

const PAGE_STEP = 24;
const CHOSEONG_ONLY = /^[ㄱ-ㅎ]+$/;

function inferTemplateDevice(tpl: StarterTemplate): 'desktop' | 'tablet' | 'mobile' {
  if (tpl.device) return tpl.device;
  if (tpl.category === 'tablet-kiosk') return 'tablet';
  if (tpl.category === 'mobile' || tpl.id.includes('mobile')) return 'mobile';
  return 'desktop';
}

export function TemplatesPage() {
  const navigate = useNavigate();
  const createNewProject = useStudioStore((s) => s.createNewProject);
  const applyBrandKit = useStudioStore((s) => s.applyBrandKit);
  const setCanvasViewMode = useCanvasSessionStore((s) => s.setCanvasViewMode);
  const setKickoffWizardOpen = useCanvasSessionStore((s) => s.setKickoffWizardOpen);
  const setInstantDesignModalOpen = useCanvasSessionStore((s) => s.setInstantDesignModalOpen);

  const [facet, setFacet] = useState<TemplateFacet>('all');
  const [deviceFilter, setDeviceFilter] = useState<'all' | 'desktop' | 'tablet' | 'mobile'>('all');
  const [shellFilter, setShellFilter] = useState<'all' | ScreenLayoutShell>('all');
  const [industryFilter, setIndustryFilter] = useState<string>('all');
  const [flowOnly, setFlowOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_STEP);

  const [previewTpl, setPreviewTpl] = useState<StarterTemplate | null>(null);
  const [previewScreenIdx, setPreviewScreenIdx] = useState(0);

  // Live Brand Kit preview across all 216+ template cards
  const [brandPreviewOn, setBrandPreviewOn] = useState(false);
  const [brandDraft, setBrandDraft] = useState<BrandKitConfig>(() => createDefaultBrandKit('cafe'));

  const activeBrand = brandPreviewOn ? brandDraft : null;

  useEffect(() => {
    document.title = '템플릿 갤러리 · Modu';
  }, []);

  const filterKey = `${facet}|${deviceFilter}|${shellFilter}|${industryFilter}|${flowOnly}|${query}`;

  // Reset pagination whenever filters change
  useEffect(() => {
    if (filterKey) setVisibleCount(PAGE_STEP);
  }, [filterKey]);

  const facetCounts = useMemo(() => {
    const map = new Map<TemplateFacet, number>();
    for (const f of FACETS) {
      map.set(f.id, STARTER_TEMPLATES.filter((t) => templateMatchesFacet(t, f.id)).length);
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim();
    const qLower = q.toLowerCase();
    const compact = q.replace(/\s+/g, '');
    const isChoseong = compact.length > 0 && CHOSEONG_ONLY.test(compact);

    return STARTER_TEMPLATES.filter((tpl) => {
      if (!templateMatchesFacet(tpl, facet)) return false;
      if (deviceFilter !== 'all' && inferTemplateDevice(tpl) !== deviceFilter) return false;
      if (shellFilter !== 'all' && tpl.layoutShell !== shellFilter) return false;
      if (industryFilter !== 'all' && tpl.industryId !== industryFilter) return false;
      if (flowOnly && !templateMatchesFacet(tpl, 'flow')) return false;
      if (!q) return true;
      const haystack = `${tpl.koName} ${tpl.name} ${tpl.description} ${tpl.badge} ${(tpl.tags ?? []).join(' ')}`;
      if (isChoseong) {
        return getChoseong(haystack).replace(/\s+/g, '').includes(compact);
      }
      return haystack.toLowerCase().includes(qLower);
    });
  }, [facet, deviceFilter, shellFilter, industryFilter, flowOnly, query]);

  const visibleTemplates = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);
  const remainingCount = Math.max(0, filtered.length - visibleTemplates.length);
  const hasSecondaryFilters =
    deviceFilter !== 'all' ||
    shellFilter !== 'all' ||
    industryFilter !== 'all' ||
    flowOnly ||
    query.trim().length > 0;

  const previewProject = useMemo(
    () => (previewTpl ? getTemplatePreviewProject(previewTpl.id, activeBrand) : null),
    [previewTpl, activeBrand],
  );
  const previewScreens = useMemo(
    () => (previewProject ? getOrderedArtboards(previewProject) : []),
    [previewProject],
  );
  const activePreviewScreen = previewScreens[previewScreenIdx] ?? previewScreens[0];

  const handleUseTemplate = async (tpl: StarterTemplate) => {
    const newId = await createNewProject({ templateId: tpl.id });
    if (activeBrand) {
      applyBrandKit(activeBrand, { applyPalette: true, overwriteManual: true });
    }
    const created = useStudioStore.getState().project;
    const screenCount = Object.keys(created.artboards).length;
    setCanvasViewMode(screenCount > 1 ? 'flow-map' : 'focus');
    setPreviewTpl(null);
    toast.success(`"${tpl.koName}" 템플릿으로 새 프로젝트를 만들었습니다.`);
    navigate(`/studio/${newId}`);
  };

  const resetAllFilters = () => {
    setFacet('all');
    setDeviceFilter('all');
    setShellFilter('all');
    setIndustryFilter('all');
    setFlowOnly(false);
    setQuery('');
  };

  return (
    <div className="py-6 md:py-8">
      <div className={siteContainer}>
        {/* Compact Header so the first row of templates sits immediately above the fold */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--studio-border)] pb-5 lg:flex-row lg:items-end">
          <div>
            <h1 className={pageTitle}>템플릿 갤러리</h1>
            <p className={`${pageLead} mt-1.5`}>
              현대 웹앱(협업·AI·에디터·개발 툴)·랜딩·모바일 앱·키오스크·멀티플로우까지{' '}
              <strong>{STARTER_TEMPLATES.length}종</strong>의 실무 템플릿을 바로 선택해 편집하세요.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setInstantDesignModalOpen(true)}
              className={btnPrimary}
            >
              <Sparkles className="h-4 w-4" />
              <span>한 줄로 시안 4안 자동 조합</span>
            </button>
            <button
              type="button"
              onClick={() => setKickoffWizardOpen(true)}
              className={btnSecondary}
            >
              <Wand2 className="h-4 w-4 text-[var(--studio-component)]" />
              <span>60초 마법사</span>
            </button>
          </div>
        </div>

        {/* Compact Smart Brand Kit Bar + Category Facets */}
        <div className="mt-4 flex flex-col gap-2.5 rounded-[11px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-3.5 py-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2">
            <label className="flex cursor-pointer items-center gap-2 text-[12.5px] font-bold">
              <input
                type="checkbox"
                checked={brandPreviewOn}
                onChange={(e) => setBrandPreviewOn(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#ff5436]"
              />
              <span>내 브랜드로 자동 미리채움</span>
            </label>
            <span className="hidden rounded bg-[var(--studio-accent-soft)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--studio-accent)] sm:inline">
              {INDUSTRY_CONTENT_PACKS.length}종 업종 팩
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              value={brandDraft.brandName}
              onChange={(e) => {
                setBrandDraft((d) => ({ ...d, brandName: e.target.value }));
                if (!brandPreviewOn) setBrandPreviewOn(true);
              }}
              placeholder="내 브랜드명 (예: 성수 로스터리)"
              aria-label="내 브랜드명"
              className={`${inputBase} h-7 w-40 text-[12px]`}
            />
            <select
              value={brandDraft.industryId}
              onChange={(e) => {
                const pack = INDUSTRY_CONTENT_PACKS.find((p) => p.id === e.target.value);
                if (pack) {
                  setBrandDraft((d) => ({
                    ...d,
                    industryId: pack.id,
                    tagline: pack.tagline,
                    accentColor: pack.recommendedAccent,
                    darkMode: pack.defaultDark,
                  }));
                  setBrandPreviewOn(true);
                }
              }}
              aria-label="브랜드 키트 업종 선택"
              className={`${inputBase} h-7 w-44 text-[12px]`}
            >
              {INDUSTRY_CONTENT_PACKS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.emoji} {p.label}
                </option>
              ))}
            </select>
            <label className="relative h-7 w-8 cursor-pointer overflow-hidden rounded-[6px] border border-[var(--studio-border-strong)]">
              <input
                type="color"
                value={brandDraft.accentColor}
                onChange={(e) => {
                  setBrandDraft((d) => ({ ...d, accentColor: e.target.value }));
                  setBrandPreviewOn(true);
                }}
                aria-label="브랜드 색상"
                className="absolute -inset-2 h-12 w-12 cursor-pointer opacity-0"
              />
              <span
                className="block h-full w-full"
                style={{ background: brandDraft.accentColor }}
              />
            </label>
          </div>
        </div>

        {/* Category Facets */}
        <div
          className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1"
          role="toolbar"
          aria-label="템플릿 유형"
        >
          {FACETS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFacet(f.id)}
              aria-pressed={facet === f.id}
              className={`${chip(facet === f.id)} shrink-0 whitespace-nowrap`}
            >
              <span>{f.label}</span>
              <span className="font-mono text-[11px] opacity-75">{facetCounts.get(f.id) ?? 0}</span>
            </button>
          ))}
        </div>

        {/* Multi-Filter Strip (Device, Industry, Flow-only, Search) */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2">
          <div className="flex flex-wrap items-center gap-2">
            {/* Device Segmented Filter */}
            <div
              role="group"
              aria-label="기기 뷰포트 필터"
              className="flex items-center gap-0.5 rounded-[7px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-0.5 text-[11.5px] font-semibold"
            >
              {(
                [
                  ['all', '전체 기기', null],
                  ['desktop', '웹', Monitor],
                  ['tablet', '태블릿', Tablet],
                  ['mobile', '모바일', Smartphone],
                ] as const
              ).map(([id, lbl, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDeviceFilter(id)}
                  className={`flex h-7 items-center gap-1 rounded-[5px] px-2.5 transition ${
                    deviceFilter === id
                      ? 'bg-[var(--studio-accent)] text-white'
                      : 'text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
                  }`}
                >
                  {Icon && <Icon className="h-3 w-3" />}
                  <span>{lbl}</span>
                </button>
              ))}
            </div>

            {/* Industry Filter Dropdown */}
            <select
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
              aria-label="업종 필터"
              className={`${inputBase} h-8 w-44 text-[12px]`}
            >
              <option value="all">전체 업종 ({INDUSTRY_CONTENT_PACKS.length}종)</option>
              {INDUSTRY_CONTENT_PACKS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.emoji} {p.label}
                </option>
              ))}
            </select>

            {/* Layout Shell Filter Dropdown */}
            <select
              value={shellFilter}
              onChange={(e) => setShellFilter(e.target.value as 'all' | ScreenLayoutShell)}
              aria-label="앱 레이아웃 쉘 필터"
              className={`${inputBase} h-8 w-44 text-[12px]`}
            >
              {SHELL_FILTER_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>

            {/* Multi-Screen Flow Toggle */}
            <button
              type="button"
              onClick={() => setFlowOnly((v) => !v)}
              aria-pressed={flowOnly}
              className={`inline-flex h-8 items-center gap-1.5 rounded-[7px] border px-2.5 text-[11.5px] font-semibold transition ${
                flowOnly
                  ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)] text-[var(--studio-accent)]'
                  : 'border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>멀티화면만</span>
            </button>

            {hasSecondaryFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-[11.5px] font-semibold text-[var(--studio-text-muted)] underline-offset-2 hover:text-[var(--studio-text)] hover:underline"
              >
                초기화
              </button>
            )}
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-end gap-2.5 lg:flex-none">
            <span className="shrink-0 font-mono text-[11.5px] text-[var(--studio-text-muted)]">
              {filtered.length}종 결과
            </span>
            <div className="relative min-w-0 flex-1 lg:w-64 lg:flex-none">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="검색 (예: 키오스크, ㅊㅊㅈ, HR)"
                aria-label="템플릿 검색"
                className={`${inputBase} h-8 w-full pr-8 pl-8 text-[12.5px]`}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="검색어 지우기"
                  className="absolute top-1.5 right-1.5 rounded p-1 text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Lazy-Rendered Progressive Template Grid */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-[14px] border border-dashed border-[var(--studio-border-strong)] bg-[var(--studio-surface-subtle)] p-10 text-center">
            <p className="text-[15px] font-semibold">조건에 맞는 템플릿이 없습니다</p>
            <p className="mt-1 text-[13px] text-[var(--studio-text-secondary)]">
              필터를 초기화하거나 한 줄 입력 4안 자동 조합으로 원하는 시안을 바로 만들어 보세요.
            </p>
            <div className="mt-4 flex justify-center gap-2">
              <button type="button" onClick={resetAllFilters} className={btnSecondary}>
                필터 초기화
              </button>
              <button
                type="button"
                onClick={() => setInstantDesignModalOpen(true)}
                className={btnPrimary}
              >
                한 줄 4안 자동 조합
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleTemplates.map((tpl, idx) => {
                const theme = getThemePreset(tpl.themePresetId);
                const dev = inferTemplateDevice(tpl);
                const shellLabel = tpl.layoutShell ? SHELL_BADGE_LABEL[tpl.layoutShell] : undefined;
                const isMulti = (tpl.screenCount ?? 1) > 1 || templateMatchesFacet(tpl, 'flow');
                const openPreview = () => {
                  setPreviewTpl(tpl);
                  setPreviewScreenIdx(0);
                };

                return (
                  <article
                    key={tpl.id}
                    className="flex flex-col overflow-hidden rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)] transition-colors hover:border-[var(--studio-border-strong)]"
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={openPreview}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openPreview();
                        }
                      }}
                      aria-label={`${tpl.koName} 화면 미리보기`}
                      className={`group relative block w-full cursor-pointer border-b border-[var(--studio-border)] bg-[var(--studio-canvas)] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--studio-accent)] ${
                        dev === 'mobile' ? 'px-10 py-3' : ''
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className={
                          dev === 'mobile'
                            ? 'pointer-events-none mx-auto max-w-[196px] overflow-hidden rounded-[18px] border-2 border-[var(--studio-border-strong)] shadow-md'
                            : 'pointer-events-none'
                        }
                      >
                        <LazyTemplateThumbnail
                          templateId={tpl.id}
                          brandKit={activeBrand}
                          aspect={dev === 'mobile' ? 1.15 : 0.62}
                          fit="width"
                          eager={idx < 6}
                        />
                      </div>
                      <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-[6px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)]/92 px-2 py-1 text-[11px] font-semibold text-[var(--studio-text)] opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                        <Eye className="h-3 w-3" />
                        <span>화면 미리보기</span>
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-[5px] bg-[var(--studio-elevated)] px-2 py-0.5 text-[11px] font-semibold text-[var(--studio-text-secondary)]">
                              {tpl.badge}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] text-[var(--studio-text-muted)]">
                              {dev === 'mobile' ? (
                                <Smartphone className="h-3 w-3" />
                              ) : dev === 'tablet' ? (
                                <Tablet className="h-3 w-3" />
                              ) : (
                                <Monitor className="h-3 w-3" />
                              )}
                              <span>
                                {dev === 'mobile' ? '모바일' : dev === 'tablet' ? '태블릿' : '웹'}
                              </span>
                            </span>
                            {isMulti && (
                              <span className="inline-flex items-center gap-0.5 rounded-[4px] bg-[var(--studio-accent-soft)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--studio-accent)]">
                                <Layers className="h-2.5 w-2.5" />
                                {tpl.screenCount ?? 4}화면
                              </span>
                            )}
                            {shellLabel && (
                              <span className="rounded-[4px] border border-[var(--studio-border)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--studio-text-muted)]">
                                {shellLabel}
                              </span>
                            )}
                          </div>
                          <div className="flex shrink-0 items-center gap-1" title={theme.koName}>
                            {[
                              theme.palette.background,
                              theme.palette.surface,
                              activeBrand ? activeBrand.accentColor : theme.palette.accent,
                            ].map((hex, i) => (
                              <span
                                key={i}
                                className="h-3 w-3 rounded-full border border-black/20"
                                style={{ background: hex }}
                              />
                            ))}
                          </div>
                        </div>

                        <h2 className="mt-2.5 text-[15.5px] font-bold tracking-[-0.015em] text-[var(--studio-text)]">
                          {tpl.koName}
                        </h2>
                        <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[var(--studio-text-secondary)]">
                          {tpl.description}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center gap-2 border-t border-[var(--studio-border)] pt-3">
                        <button
                          type="button"
                          onClick={() => void handleUseTemplate(tpl)}
                          className="inline-flex h-8 flex-1 items-center justify-center rounded-[7px] bg-[var(--studio-accent)] px-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-[var(--studio-accent-hover)]"
                        >
                          이 템플릿으로 시작
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewTpl(tpl);
                            setPreviewScreenIdx(0);
                          }}
                          className="inline-flex h-8 items-center justify-center rounded-[7px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-2.5 text-[12px] font-medium text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                        >
                          상세
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {remainingCount > 0 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + PAGE_STEP)}
                  className={`${btnSecondary} px-6`}
                >
                  <ChevronDown className="h-4 w-4" />
                  <span>
                    템플릿 더 보기 (+{Math.min(PAGE_STEP, remainingCount)} / 남은 {remainingCount}
                    종)
                  </span>
                </button>
              </div>
            )}
          </>
        )}

        {/* Bottom Instant Synthesizer Banner */}
        <div className="mt-12 flex flex-col justify-between gap-4 rounded-[14px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[17px] font-bold">원하는 조합이 딱 안 보이시나요?</h2>
            <p className="mt-1 text-[13.5px] text-[var(--studio-text-secondary)]">
              만들고 싶은 서비스만 한 줄로 적으면 업종 카피·테마·섹션이 다른 4가지 시안을 0.1초 만에
              자동으로 조합해 드립니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setInstantDesignModalOpen(true)}
            className={`${btnPrimary} shrink-0`}
          >
            <Sparkles className="h-4 w-4" />
            <span>한 줄 4안 자동 조합</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Template Detail Preview Dialog */}
      <SiteDialog
        open={Boolean(previewTpl && previewProject)}
        onClose={() => setPreviewTpl(null)}
        title={previewTpl?.koName ?? ''}
        description={previewTpl?.description}
        size="xl"
        footer={
          previewTpl && (
            <>
              <button type="button" onClick={() => setPreviewTpl(null)} className={btnSecondary}>
                닫기
              </button>
              <button
                type="button"
                onClick={() => void handleUseTemplate(previewTpl)}
                className={btnPrimary}
              >
                <span>이 템플릿으로 편집 시작</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )
        }
      >
        {previewTpl && previewProject && activePreviewScreen && (
          <div className="space-y-4">
            {previewScreens.length > 1 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {previewScreens.map((ab, idx) => (
                  <button
                    key={ab.id}
                    type="button"
                    onClick={() => setPreviewScreenIdx(idx)}
                    className={chip(idx === previewScreenIdx)}
                  >
                    <span>{ab.name}</span>
                    <span className="font-mono text-[10.5px] opacity-75">{ab.route}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="overflow-hidden rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-canvas)]">
              <ArtboardThumbnail
                artboard={activePreviewScreen}
                designSystem={previewProject.designSystem}
                aspect={activePreviewScreen.preset === 'mobile' ? 0.56 : 0.62}
                fit={activePreviewScreen.preset === 'mobile' ? 'contain' : 'width'}
              />
            </div>

            <div className="grid gap-3 rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-4 text-[12.5px] sm:grid-cols-3">
              <div>
                <div className="text-[11px] font-semibold text-[var(--studio-text-muted)]">
                  디자인 시스템
                </div>
                <div className="mt-1 font-semibold text-[var(--studio-text)]">
                  {getThemePreset(previewTpl.themePresetId).koName}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[var(--studio-text-muted)]">
                  화면 · 블록 구성
                </div>
                <div className="mt-1 font-mono text-[var(--studio-text)]">
                  {previewScreens.length}화면 · {countBlocks(previewProject)}블록 · 플로우{' '}
                  {previewProject.screenFlows?.length ?? 0}개
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[var(--studio-text-muted)]">
                  기본 기술 스택
                </div>
                <div className="mt-1 font-semibold text-[var(--studio-text)]">
                  {TECH_STACK_LABELS[previewProject.techStack] ?? previewProject.techStack}
                </div>
              </div>
            </div>
          </div>
        )}
      </SiteDialog>
    </div>
  );
}
