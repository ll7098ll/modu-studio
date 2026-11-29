import { getChoseong } from 'es-hangul';
import {
  Check,
  Dices,
  FilePlus2,
  ImagePlus,
  Layers,
  Monitor,
  PanelLeftClose,
  Plus,
  Search,
  Shuffle,
  Smartphone,
  Sparkles,
  Star,
  Tablet,
  Trash2,
  Upload,
  Wand2,
  X,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { type TemplateFacet, templateMatchesFacet } from '@/components/preview/templatePreview';
import {
  LazySectionThumbnail,
  LazyTemplateThumbnail,
} from '@/components/workbench/LazyVisibleThumbnail';
import { MiniComponentGlyph } from '@/components/workbench/MiniComponentGlyph';
import {
  createDefaultBrandKit,
  getIndustryContentPack,
  INDUSTRY_CONTENT_PACKS,
} from '@/engines/auto-apply/brandKit';
import {
  type ExtractedThemeResult,
  extractThemeVariantsFromFile,
} from '@/engines/auto-apply/imageToTheme';
import {
  buildShuffledDesignSystem,
  COLOR_HARMONY_MODES,
  type ColorHarmonyMode,
  generateHarmonyPalette,
  RHYTHM_PRESETS,
  SURFACE_ARCHETYPES,
  TYPOGRAPHY_PAIRINGS,
} from '@/engines/auto-apply/styleRemix';
import { ALL_CATALOG_ITEMS, getCanonicalShortName, searchCatalog } from '@/registry/catalog';
import {
  SECTION_CATEGORIES,
  SECTION_RECIPES,
  type SectionCategoryId,
} from '@/registry/sections/sectionRecipes';
import { TEXT_PAIRINGS } from '@/registry/sections/textPairings';
import { STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import { THEME_PRESETS } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { BrandKitConfig, CatalogCategory } from '@/types/studio';

const TEMPLATE_CHIPS: Array<{ id: TemplateFacet; label: string }> = [
  { id: 'all', label: '전체' },
  { id: 'webapp-productivity', label: '협업·생산성 앱' },
  { id: 'webapp-studio', label: '에디터·빌더 툴' },
  { id: 'ai-dev', label: 'AI·바이브코딩' },
  { id: 'landing', label: '랜딩' },
  { id: 'mobile', label: '모바일 앱' },
  { id: 'dashboard', label: '대시보드' },
  { id: 'commerce', label: '쇼핑몰' },
  { id: 'local-booking', label: '카페·예약' },
  { id: 'tablet-kiosk', label: '태블릿·키오스크' },
  { id: 'auth-system', label: '인증·시스템' },
  { id: 'portfolio', label: '포트폴리오' },
  { id: 'flow', label: '멀티화면' },
  { id: 'event-community', label: '이벤트·커뮤니티' },
];

const EASY_ELEMENT_GROUPS: Array<{ id: string; label: string; cats: CatalogCategory[] }> = [
  { id: 'all', label: '전체', cats: [] },
  { id: 'typography', label: '텍스트 · 아이콘', cats: ['typography'] },
  { id: 'inputs', label: '버튼 · 입력', cats: ['inputs'] },
  { id: 'frames', label: '카드 · 박스', cats: ['frames'] },
  { id: 'navigation', label: '메뉴 · 탭', cats: ['navigation'] },
  { id: 'charts', label: '차트 · 지표', cats: ['charts'] },
  { id: 'data', label: '표 · 목록', cats: ['data'] },
  { id: 'saas', label: '협업 · HR · SaaS', cats: ['saas'] },
  { id: 'commerce', label: '상품 · 예약', cats: ['commerce', 'marketing'] },
  { id: 'media', label: '미디어 · AI', cats: ['media', 'ai'] },
  { id: 'overlays', label: '모달 · 상태', cats: ['overlays'] },
];

const CHOSEONG_ONLY = /^[ㄱ-ㅎ]+$/;

function matchesKoreanQuery(haystack: string, query: string): boolean {
  const q = query.trim();
  if (!q) return true;
  const compact = q.replace(/\s+/g, '');
  if (CHOSEONG_ONLY.test(compact)) {
    return getChoseong(haystack).replace(/\s+/g, '').includes(compact);
  }
  return haystack.toLowerCase().includes(q.toLowerCase());
}

export function CanvaAssetDrawer() {
  const leftTab = useCanvasSessionStore((s) => s.leftTab);
  const toggleLeftPanel = useCanvasSessionStore((s) => s.toggleLeftPanel);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const pendingSectionInsertIndex = useCanvasSessionStore((s) => s.pendingSectionInsertIndex);
  const setPendingSectionInsertIndex = useCanvasSessionStore((s) => s.setPendingSectionInsertIndex);
  const setInstantDesignModalOpen = useCanvasSessionStore((s) => s.setInstantDesignModalOpen);
  const triggerFitViewport = useCanvasSessionStore((s) => s.triggerFitViewport);

  const project = useStudioStore((s) => s.project);
  const artboard = project.artboards[project.activeArtboardId];
  const customPrefabs = useStudioStore((s) => s.customPrefabs);

  const [tplFacet, setTplFacet] = useState<TemplateFacet>('all');
  const [tplDevice, setTplDevice] = useState<'all' | 'desktop' | 'tablet' | 'mobile'>('all');
  const [tplQuery, setTplQuery] = useState('');
  const [tplLimit, setTplLimit] = useState(24);
  const [previewWithBrand, setPreviewWithBrand] = useState(true);

  const [secCategory, setSecCategory] = useState<SectionCategoryId | 'all'>('all');
  const [secQuery, setSecQuery] = useState('');

  const [elemGroup, setElemGroup] = useState('all');
  const [elemQuery, setElemQuery] = useState('');
  const [elemLimit, setElemLimit] = useState(48);
  const [showSavedElements, setShowSavedElements] = useState(false);

  // Style Remix state
  const [shuffleCounter, setShuffleCounter] = useState(1);
  const [harmonyMode, setHarmonyMode] = useState<ColorHarmonyMode>('tinted-neutral');
  const [extractedTheme, setExtractedTheme] = useState<ExtractedThemeResult | null>(null);
  const [extracting, setExtracting] = useState(false);
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  // Brand Kit draft synced with project.brandKit
  const [brandDraft, setBrandDraft] = useState<BrandKitConfig>(
    () => project.brandKit ?? createDefaultBrandKit('saas'),
  );
  const [protectManualEdits, setProtectManualEdits] = useState(true);

  const activeBrandForPreview = previewWithBrand ? (project.brandKit ?? null) : null;

  const filteredTemplates = useMemo(
    () =>
      STARTER_TEMPLATES.filter((t) => {
        if (t.id === 'blank-sandbox') return false;
        if (!templateMatchesFacet(t, tplFacet)) return false;
        if (tplDevice !== 'all') {
          const dev =
            t.device ??
            (t.category === 'tablet-kiosk'
              ? 'tablet'
              : t.category === 'mobile' || t.id.includes('mobile')
                ? 'mobile'
                : 'desktop');
          if (dev !== tplDevice) return false;
        }
        return matchesKoreanQuery(
          `${t.koName} ${t.name} ${t.description} ${t.badge} ${(t.tags ?? []).join(' ')}`,
          tplQuery,
        );
      }),
    [tplFacet, tplDevice, tplQuery],
  );

  const filteredSections = useMemo(
    () =>
      SECTION_RECIPES.filter((r) => {
        if (secCategory !== 'all' && r.category !== secCategory) return false;
        return matchesKoreanQuery(`${r.koName} ${r.description} ${r.tags.join(' ')}`, secQuery);
      }),
    [secCategory, secQuery],
  );

  const filteredElements = useMemo(() => {
    const grp = EASY_ELEMENT_GROUPS.find((g) => g.id === elemGroup);
    const pool =
      grp && grp.cats.length > 0
        ? ALL_CATALOG_ITEMS.filter((item) => grp.cats.includes(item.category))
        : ALL_CATALOG_ITEMS.filter((item) => item.category !== 'ux');
    return searchCatalog(elemQuery, 'all', 'all', pool);
  }, [elemGroup, elemQuery]);

  const handleImageFileExtract = async (file: File | undefined) => {
    if (!file) return;
    setExtracting(true);
    try {
      const result = await extractThemeVariantsFromFile(file);
      setExtractedTheme(result);
      // Immediately apply the top matched variant!
      const top = result.variants[0];
      if (top) {
        useStudioStore.getState().applyDesignSystemFull(`이미지 색상 자동 추출 (${top.label})`, {
          ...project.designSystem,
          presetId: top.id,
          palette: top.palette,
        });
        toast.success('이미지에서 조화로운 색상을 추출해 즉시 적용했습니다!');
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : '이미지 색상 추출에 실패했습니다.');
    } finally {
      setExtracting(false);
    }
  };

  const handleFullStyleShuffle = (keepColor = false) => {
    const nextStep = shuffleCounter + 1;
    setShuffleCounter(nextStep);
    const { designSystem, label } = buildShuffledDesignSystem(project.designSystem, nextStep, {
      keepColor,
    });
    useStudioStore.getState().applyDesignSystemFull(`원클릭 리믹스 (${label})`, designSystem);
    toast.success(`분위기 리믹스: ${label}`);
  };

  const handleApplyHarmony = (mode: ColorHarmonyMode) => {
    setHarmonyMode(mode);
    const nextStep = shuffleCounter + 1;
    setShuffleCounter(nextStep);
    const isDark =
      project.designSystem.palette.background.startsWith('#0') ||
      project.designSystem.palette.background.startsWith('#1');
    const palette = generateHarmonyPalette(
      project.designSystem.palette.accent,
      mode,
      isDark,
      nextStep,
    );
    useStudioStore.getState().applyDesignSystemFull(`배색 조화 적용 (${mode})`, {
      ...project.designSystem,
      presetId: `harmony-${mode}`,
      palette,
    });
  };

  const handleApplyBrandKit = (overrideDraft?: BrandKitConfig) => {
    const target = overrideDraft ?? brandDraft;
    const count = useStudioStore.getState().applyBrandKit(target, {
      applyPalette: true,
      overwriteManual: !protectManualEdits,
    });
    toast.success(
      `"${target.brandName}" 브랜드와 업종 카피를 적용했습니다 (${count}개 블록 자동 반영).`,
    );
  };

  const tabHeading: Record<string, { title: string; sub: string }> = {
    templates: { title: '템플릿 갤러리', sub: `${STARTER_TEMPLATES.length - 1}종 완성 화면` },
    sections: { title: '섹션 레고 조합', sub: `${SECTION_RECIPES.length}종 자동 정렬 섹션` },
    elements: { title: '개별 요소 추가', sub: '클릭하면 빈 자리에 깔끔하게 삽입' },
    text: { title: '텍스트 조합', sub: '미리 조판된 글자 세트 1클릭 삽입' },
    styles: { title: '스타일 · 자동 배색', sub: '클릭 한 번으로 전체 분위기 변신' },
    brand: { title: '스마트 브랜드 키트', sub: '1회 입력으로 모든 템플릿 자동 맞춤' },
  };

  const headerInfo = tabHeading[leftTab] ?? tabHeading.templates;

  return (
    <aside className="flex h-full flex-col border-r border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)] select-none">
      {/* Drawer Header */}
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-[var(--studio-border)] px-3">
        <div className="min-w-0">
          <div className="truncate text-[12.5px] font-bold tracking-[-0.015em]">
            {headerInfo.title}
          </div>
          <div className="truncate text-[10px] text-[var(--studio-text-muted)]">
            {headerInfo.sub}
          </div>
        </div>
        <button
          type="button"
          onClick={toggleLeftPanel}
          title="서랍 접기"
          aria-label="서랍 접기"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
        >
          <PanelLeftClose className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* =================================================================
          TAB 1: VISUAL TEMPLATES (76+ Templates, Apply to Page OR Add Page)
         ================================================================= */}
      {leftTab === 'templates' && (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="space-y-2 border-b border-[var(--studio-border)] p-2.5">
            {/* Instant 4-Variant Synthesizer CTA */}
            <button
              type="button"
              onClick={() => setInstantDesignModalOpen(true)}
              className="flex w-full items-center justify-between rounded-[9px] border border-[var(--studio-accent)]/40 bg-[var(--studio-accent-soft)] px-2.5 py-2 text-left transition hover:bg-[var(--studio-accent)] hover:text-white"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11.5px] font-bold">
                  <Wand2 className="h-3.5 w-3.5 shrink-0" />
                  <span>한 줄 입력 → 시안 4안 자동 조합</span>
                </div>
                <div className="mt-0.5 truncate text-[10px] opacity-80">
                  고르기 귀찮다면 목표만 적고 4개 시안 비교
                </div>
              </div>
              <Sparkles className="h-4 w-4 shrink-0" />
            </button>

            {/* Search */}
            <div className="relative">
              <Search className="pointer-events-none absolute top-2 left-2.5 h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
              <input
                value={tplQuery}
                onChange={(e) => setTplQuery(e.target.value)}
                placeholder="카페, 쇼핑몰, ㅍㅌㅍㄹㅇ 검색..."
                className="h-8 w-full rounded-[7px] border border-transparent bg-[var(--studio-elevated)] pr-7 pl-8 text-[11.5px] text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:border-[var(--studio-accent)] focus:outline-none"
              />
              {tplQuery && (
                <button
                  type="button"
                  onClick={() => setTplQuery('')}
                  aria-label="검색어 지우기"
                  className="absolute top-2 right-2 text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Mini Device Filter */}
            <div className="grid grid-cols-4 gap-0.5 rounded-[7px] bg-[var(--studio-surface-subtle)] p-0.5 text-[10px] font-semibold">
              {(
                [
                  ['all', '전체'],
                  ['desktop', '웹'],
                  ['tablet', '태블릿'],
                  ['mobile', '모바일'],
                ] as const
              ).map(([devId, lbl]) => (
                <button
                  key={devId}
                  type="button"
                  onClick={() => {
                    setTplDevice(devId);
                    setTplLimit(24);
                  }}
                  className={`rounded-[5px] py-1 transition ${
                    tplDevice === devId
                      ? 'bg-[var(--studio-elevated)] text-[var(--studio-text)]'
                      : 'text-[var(--studio-text-muted)] hover:text-[var(--studio-text-secondary)]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            {/* Category Chips */}
            <div className="flex gap-1 overflow-x-auto pb-0.5">
              {TEMPLATE_CHIPS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setTplFacet(c.id);
                    setTplLimit(24);
                  }}
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition ${
                    tplFacet === c.id
                      ? 'bg-[var(--studio-accent)] text-white'
                      : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {project.brandKit && (
              <label className="flex cursor-pointer items-center justify-between rounded-[6px] bg-[var(--studio-surface-subtle)] px-2 py-1 text-[10.5px]">
                <span className="truncate text-[var(--studio-text-secondary)]">
                  내 브랜드({project.brandKit.brandName})로 미리보기
                </span>
                <input
                  type="checkbox"
                  checked={previewWithBrand}
                  onChange={(e) => setPreviewWithBrand(e.target.checked)}
                  className="accent-[#ff5436]"
                />
              </label>
            )}
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto p-2.5">
            {filteredTemplates.length === 0 ? (
              <div className="py-10 text-center text-xs text-[var(--studio-text-muted)]">
                일치하는 템플릿이 없습니다.
              </div>
            ) : (
              <>
                {filteredTemplates.slice(0, tplLimit).map((tpl, idx) => {
                  const isMobile = tpl.device === 'mobile' || tpl.id.includes('mobile');
                  const isTablet = tpl.device === 'tablet' || tpl.category === 'tablet-kiosk';
                  return (
                    <div
                      key={tpl.id}
                      className="group overflow-hidden rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] transition hover:border-[var(--studio-accent)]"
                    >
                      <div className="relative">
                        <LazyTemplateThumbnail
                          templateId={tpl.id}
                          brandKit={activeBrandForPreview}
                          aspect={0.62}
                          eager={idx < 4}
                        />
                        <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-[5px] bg-black/70 px-1.5 py-0.5 text-[9.5px] font-semibold text-white backdrop-blur-xs">
                          {isMobile ? (
                            <Smartphone className="h-2.5 w-2.5" />
                          ) : isTablet ? (
                            <Tablet className="h-2.5 w-2.5" />
                          ) : (
                            <Monitor className="h-2.5 w-2.5" />
                          )}
                          {tpl.badge}
                        </span>

                        {/* Hover Quick Apply Actions */}
                        <div className="absolute inset-x-0 bottom-0 flex gap-1.5 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                          <button
                            type="button"
                            onClick={() => {
                              useStudioStore
                                .getState()
                                .applyTemplateToActiveArtboard(tpl.id, { applyTheme: true });
                              selectOnly(null);
                              triggerFitViewport();
                              toast.success(`"${tpl.koName}"을(를) 현재 페이지에 적용했습니다.`);
                            }}
                            className="flex-1 rounded-[6px] bg-[var(--studio-accent)] py-1.5 text-[10.5px] font-bold text-white shadow-xs hover:bg-[var(--studio-accent-hover)]"
                          >
                            현재 페이지 적용
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const newId = useStudioStore.getState().addTemplateAsNewPage(tpl.id);
                              if (newId) {
                                selectOnly(null);
                                triggerFitViewport();
                                toast.success(`"${tpl.koName}"을(를) 새 페이지로 추가했습니다.`);
                              }
                            }}
                            title="새 페이지로 추가"
                            className="flex items-center gap-1 rounded-[6px] bg-white/92 px-2 py-1.5 text-[10.5px] font-bold text-slate-900 hover:bg-white"
                          >
                            <FilePlus2 className="h-3 w-3" />
                            <span>새 페이지</span>
                          </button>
                        </div>
                      </div>

                      <div className="p-2">
                        <div className="truncate text-[11.5px] font-bold text-[var(--studio-text)]">
                          {tpl.koName}
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-[10px] text-[var(--studio-text-muted)]">
                          {tpl.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
                {filteredTemplates.length > tplLimit && (
                  <button
                    type="button"
                    onClick={() => setTplLimit((n) => n + 24)}
                    className="w-full rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] py-2 text-[11px] font-semibold text-[var(--studio-text-secondary)] hover:border-[var(--studio-accent)] hover:text-[var(--studio-text)]"
                  >
                    템플릿 더 보기 ({filteredTemplates.length - tplLimit}종 남음)
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* =================================================================
          TAB 2: MODULAR SECTION RECIPES (68 Lego Sections, Auto-Stack!)
         ================================================================= */}
      {leftTab === 'sections' && (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="space-y-2 border-b border-[var(--studio-border)] p-2.5">
            {pendingSectionInsertIndex !== null && (
              <div className="flex items-center justify-between rounded-[7px] border border-[var(--studio-socket)]/50 bg-[var(--studio-socket-soft)] px-2.5 py-1.5 text-[10.5px] font-semibold text-[var(--studio-socket)]">
                <span>#{pendingSectionInsertIndex + 1} 위치에 끼워 넣기 대기 중</span>
                <button
                  type="button"
                  onClick={() => setPendingSectionInsertIndex(null)}
                  className="rounded p-0.5 hover:bg-black/10"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}

            <div className="relative">
              <Search className="pointer-events-none absolute top-2 left-2.5 h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
              <input
                value={secQuery}
                onChange={(e) => setSecQuery(e.target.value)}
                placeholder="히어로, 요금제, 후기, 차트 검색..."
                className="h-8 w-full rounded-[7px] border border-transparent bg-[var(--studio-elevated)] pr-7 pl-8 text-[11.5px] text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:border-[var(--studio-accent)] focus:outline-none"
              />
              {secQuery && (
                <button
                  type="button"
                  onClick={() => setSecQuery('')}
                  className="absolute top-2 right-2 text-[var(--studio-text-muted)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex gap-1 overflow-x-auto pb-0.5">
              <button
                type="button"
                onClick={() => setSecCategory('all')}
                className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition ${
                  secCategory === 'all'
                    ? 'bg-[var(--studio-accent)] text-white'
                    : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)]'
                }`}
              >
                전체 {SECTION_RECIPES.length}
              </button>
              {SECTION_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSecCategory(cat.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition ${
                    secCategory === cat.id
                      ? 'bg-[var(--studio-accent)] text-white'
                      : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
                  }`}
                >
                  {cat.koName}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto p-2.5">
            {filteredSections.map((recipe) => {
              const handleInsertSection = () => {
                const id = useStudioStore
                  .getState()
                  .insertSectionRecipe(recipe.id, pendingSectionInsertIndex ?? undefined);
                setPendingSectionInsertIndex(null);
                if (id) selectOnly(id);
                toast.success(`"${recipe.koName}" 섹션을 깔끔하게 쌓았습니다.`);
              };
              return (
                <div
                  key={recipe.id}
                  role="button"
                  tabIndex={0}
                  onClick={handleInsertSection}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleInsertSection();
                    }
                  }}
                  className="group block w-full cursor-pointer overflow-hidden rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] text-left transition hover:border-[var(--studio-accent)] focus-visible:outline-2 focus-visible:outline-[var(--studio-accent)]"
                >
                  <div aria-hidden="true" className="relative pointer-events-none">
                    <LazySectionThumbnail
                      recipe={recipe}
                      designSystem={project.designSystem}
                      artboardWidth={artboard?.width ?? 1280}
                    />
                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-[6px] bg-[var(--studio-accent)] px-2 py-1 text-[10px] font-bold text-white opacity-0 shadow-xs transition-opacity group-hover:opacity-100">
                      <Plus className="h-3 w-3" /> 클릭해 추가
                    </span>
                  </div>
                  <div className="p-2">
                    <div className="truncate text-[11.5px] font-bold text-[var(--studio-text)]">
                      {recipe.koName}
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-[10px] text-[var(--studio-text-muted)]">
                      {recipe.description}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================
          TAB 3: EASY CURATED ELEMENTS + SAVED PREFABS
         ================================================================= */}
      {leftTab === 'elements' && (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="space-y-2 border-b border-[var(--studio-border)] p-2.5">
            <div className="grid grid-cols-2 gap-1 rounded-[7px] bg-[var(--studio-surface-subtle)] p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setShowSavedElements(false)}
                className={`rounded-[5px] py-1 transition ${
                  !showSavedElements
                    ? 'bg-[var(--studio-elevated)] text-[var(--studio-text)]'
                    : 'text-[var(--studio-text-muted)]'
                }`}
              >
                기본 요소
              </button>
              <button
                type="button"
                onClick={() => setShowSavedElements(true)}
                className={`rounded-[5px] py-1 transition ${
                  showSavedElements
                    ? 'bg-[var(--studio-elevated)] text-[var(--studio-text)]'
                    : 'text-[var(--studio-text-muted)]'
                }`}
              >
                내 저장함 ({customPrefabs.length})
              </button>
            </div>

            {!showSavedElements && (
              <>
                <div className="relative">
                  <Search className="pointer-events-none absolute top-2 left-2.5 h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  <input
                    value={elemQuery}
                    onChange={(e) => setElemQuery(e.target.value)}
                    placeholder="버튼, 차트, 표, 검색창, ㅂㅌ..."
                    className="h-8 w-full rounded-[7px] border border-transparent bg-[var(--studio-elevated)] pr-7 pl-8 text-[11.5px] text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:border-[var(--studio-accent)] focus:outline-none"
                  />
                </div>
                <div className="flex gap-1 overflow-x-auto pb-0.5">
                  {EASY_ELEMENT_GROUPS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setElemGroup(g.id)}
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition ${
                        elemGroup === g.id
                          ? 'bg-[var(--studio-accent)] text-white'
                          : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)]'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {showSavedElements ? (
            <div className="flex-1 space-y-2 overflow-y-auto p-2.5">
              {customPrefabs.length === 0 ? (
                <div className="rounded-[10px] border border-dashed border-[var(--studio-border-strong)] p-5 text-center text-xs text-[var(--studio-text-muted)]">
                  <Star className="mx-auto mb-2 h-5 w-5 text-[var(--studio-warn)]" />
                  <div className="font-semibold text-[var(--studio-text)]">
                    저장된 요소 세트가 없습니다
                  </div>
                  <p className="mt-1 text-[10.5px]">
                    자주 쓰는 조합을 저장해두면 여기서 클릭 한 번에 꺼내 쓸 수 있습니다.
                  </p>
                </div>
              ) : (
                customPrefabs.map((prefab) => (
                  <div
                    key={prefab.id}
                    className="flex items-center justify-between rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2.5 hover:border-[var(--studio-accent)]"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        const id = useStudioStore.getState().instantiatePrefab(prefab.id, 60, 80);
                        if (id) selectOnly(id);
                      }}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="truncate text-[11.5px] font-semibold">{prefab.name}</div>
                      <div className="font-mono text-[10px] text-[var(--studio-text-muted)]">
                        {Object.keys(prefab.nodes).length}개 블록
                      </div>
                    </button>
                    <button
                      type="button"
                      aria-label="삭제"
                      onClick={() => useStudioStore.getState().deletePrefab(prefab.id)}
                      className="rounded p-1 text-[var(--studio-text-muted)] hover:text-[var(--studio-danger)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="grid flex-1 auto-rows-max grid-cols-2 gap-2 overflow-y-auto p-2.5">
              {filteredElements.slice(0, elemLimit).map((item) => (
                <button
                  key={item.type}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('application/x-modu-component', item.type);
                    e.dataTransfer.effectAllowed = 'copy';
                  }}
                  onClick={() => {
                    if (!artboard) return;
                    const maxBottom = Object.values(artboard.nodes).reduce(
                      (acc, n) => Math.max(acc, n.bounds.y + n.bounds.height),
                      24,
                    );
                    const x =
                      artboard.preset === 'mobile'
                        ? 16
                        : Math.round(
                            (artboard.width -
                              Math.min(artboard.width - 80, item.defaultSize.width)) /
                              2,
                          );
                    const y = Math.min(artboard.height - 60, maxBottom + 20);
                    const newId = useStudioStore
                      .getState()
                      .addBlockAt(item.type, Math.max(16, x), y);
                    selectOnly(newId);
                    toast.success(`"${item.koName}" 요소를 추가했습니다.`);
                  }}
                  className="flex h-[96px] flex-col items-center justify-between rounded-[9px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2 text-center transition hover:border-[var(--studio-accent)] hover:bg-[var(--studio-elevated)]"
                >
                  <div className="flex flex-1 items-center justify-center">
                    <MiniComponentGlyph type={item.type} category={item.category} />
                  </div>
                  <div className="w-full min-w-0">
                    <div className="truncate text-[10.5px] font-bold text-[var(--studio-text)]">
                      {item.koName.split('(')[0].trim()}
                    </div>
                    <div className="truncate text-[9px] text-[var(--studio-text-muted)]">
                      {getCanonicalShortName(item)}
                    </div>
                  </div>
                </button>
              ))}
              {filteredElements.length > elemLimit && (
                <button
                  type="button"
                  onClick={() => setElemLimit((n) => n + 48)}
                  className="col-span-2 rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] py-2 text-[11px] font-semibold text-[var(--studio-text-secondary)] hover:border-[var(--studio-accent)] hover:text-[var(--studio-text)]"
                >
                  요소 더 보기 ({filteredElements.length - elemLimit}개 남음)
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* =================================================================
          TAB 4: MIRICANVAS-STYLE TEXT PAIRINGS (12 Pre-Designed Sets)
         ================================================================= */}
      {leftTab === 'text' && (
        <div className="flex-1 space-y-2 overflow-y-auto p-2.5">
          <div className="rounded-[8px] bg-[var(--studio-surface-subtle)] px-2.5 py-2 text-[10.5px] text-[var(--studio-text-secondary)]">
            클릭하면 글자 크기와 여백이 이미 맞춰진 <strong>타이포 조합</strong>이 화면 아래에
            깔끔하게 추가됩니다.
          </div>

          {TEXT_PAIRINGS.map((tp) => (
            <button
              key={tp.id}
              type="button"
              onClick={() => {
                const id = useStudioStore.getState().insertTextPairing(tp.id);
                if (id) selectOnly(id);
                toast.success(`"${tp.koName}" 텍스트 조합을 추가했습니다.`);
              }}
              className="group flex w-full flex-col gap-1.5 rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-3 text-left transition hover:border-[var(--studio-accent)] hover:bg-[var(--studio-elevated)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-[var(--studio-accent-soft)] px-1.5 py-0.5 text-[9.5px] font-bold text-[var(--studio-accent)]">
                  {tp.badge}
                </span>
                <span className="text-[10px] font-semibold text-[var(--studio-accent)] opacity-0 transition-opacity group-hover:opacity-100">
                  + 추가
                </span>
              </div>
              <div className="text-[14px] leading-snug font-extrabold tracking-[-0.02em] text-[var(--studio-text)]">
                {tp.previewTitle}
              </div>
              <div className="text-[10.5px] text-[var(--studio-text-muted)]">{tp.previewSub}</div>
            </button>
          ))}
        </div>
      )}

      {/* =================================================================
          TAB 5: 4-AXIS AUTO STYLE REMIX + IMAGE-TO-THEME + 24 THEMES
         ================================================================= */}
      {leftTab === 'styles' && (
        <div className="flex-1 space-y-4 overflow-y-auto p-3 text-[11.5px]">
          {/* 1-Click Magic Shuffle Buttons */}
          <section className="space-y-1.5">
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleFullStyleShuffle(false)}
                className="flex h-9 items-center justify-center gap-1.5 rounded-[8px] bg-[var(--studio-accent)] px-2 text-[11.5px] font-bold text-white shadow-xs transition hover:bg-[var(--studio-accent-hover)]"
              >
                <Dices className="h-4 w-4" />
                <span>분위기 셔플</span>
              </button>
              <button
                type="button"
                onClick={() => handleFullStyleShuffle(true)}
                className="flex h-9 items-center justify-center gap-1.5 rounded-[8px] border border-[var(--studio-border-strong)] bg-[var(--studio-elevated)] px-2 text-[11.5px] font-semibold text-[var(--studio-text)] transition hover:border-[var(--studio-accent)]"
              >
                <Shuffle className="h-3.5 w-3.5 text-[var(--studio-accent)]" />
                <span>같은 색 변주</span>
              </button>
            </div>
            <p className="text-[10px] text-[var(--studio-text-muted)]">
              누를 때마다 배색·질감·폰트가 WCAG 가독성 기준에 맞춰 자동 조합됩니다.
            </p>
          </section>

          {/* Image / Screenshot -> Auto Theme Extractor */}
          <section className="space-y-2 rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-bold">
                <ImagePlus className="h-3.5 w-3.5 text-[var(--studio-socket)]" />
                이미지 1장 → 테마 자동 추출
              </span>
            </div>
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                void handleImageFileExtract(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                void handleImageFileExtract(e.dataTransfer.files?.[0]);
              }}
              className="flex w-full flex-col items-center justify-center gap-1 rounded-[8px] border border-dashed border-[var(--studio-border-strong)] bg-[var(--studio-surface)] py-3 text-center transition hover:border-[var(--studio-accent)]"
            >
              <Upload className="h-4 w-4 text-[var(--studio-text-muted)]" />
              <span className="text-[11px] font-semibold">
                {extracting ? '색상 분석 중...' : '로고 · 마음에 드는 앱 캡처 올리기'}
              </span>
              <span className="text-[9.5px] text-[var(--studio-text-muted)]">
                클릭 또는 드래그 시 전체 배색 자동 생성
              </span>
            </button>

            {extractedTheme && (
              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-[var(--studio-text-muted)]">추출 색감:</span>
                  {extractedTheme.swatches.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="h-4 w-4 rounded-full border border-black/20"
                      style={{ background: hex }}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {extractedTheme.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        useStudioStore.getState().applyDesignSystemFull(`추출 테마 (${v.label})`, {
                          ...project.designSystem,
                          presetId: v.id,
                          palette: v.palette,
                        });
                        toast.success(`"${v.label}" 추출 테마를 적용했습니다.`);
                      }}
                      className="rounded-[7px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-2 text-left transition hover:border-[var(--studio-accent)]"
                    >
                      <div className="flex items-center gap-1">
                        {[v.palette.background, v.palette.surface, v.palette.accent].map((c, i) => (
                          <span
                            key={i}
                            className="h-3 w-3 rounded-full border border-black/15"
                            style={{ background: c }}
                          />
                        ))}
                      </div>
                      <div className="mt-1 truncate text-[10.5px] font-bold">{v.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Color Harmony Rule Chips */}
          <section className="space-y-1.5">
            <h3 className="text-[11px] font-bold text-[var(--studio-text)]">배색 조화 규칙</h3>
            <div className="grid grid-cols-3 gap-1">
              {COLOR_HARMONY_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleApplyHarmony(m.id)}
                  className={`rounded-[6px] py-1.5 text-[10px] font-semibold transition ${
                    harmonyMode === m.id
                      ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent)] ring-1 ring-[var(--studio-accent)]/40'
                      : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
                  }`}
                >
                  {m.koName}
                </button>
              ))}
            </div>
          </section>

          {/* Surface Archetype (5 Visual Flavors) */}
          <section className="space-y-1.5">
            <h3 className="text-[11px] font-bold text-[var(--studio-text)]">표면 질감 스타일</h3>
            <div className="space-y-1">
              {SURFACE_ARCHETYPES.map((s) => {
                const active = (project.designSystem.surfaceArchetype ?? 'clean-hairline') === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => useStudioStore.getState().setSurfaceArchetype(s.id)}
                    className={`flex w-full items-center justify-between rounded-[7px] border px-2.5 py-2 text-left transition ${
                      active
                        ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)]'
                        : 'border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] hover:border-[var(--studio-border-strong)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold">{s.koName}</div>
                      <div className="truncate text-[9.5px] text-[var(--studio-text-muted)]">
                        {s.desc}
                      </div>
                    </div>
                    {active && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-[var(--studio-accent)]" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Typography Pairing & Rhythm */}
          <section className="space-y-1.5">
            <h3 className="text-[11px] font-bold text-[var(--studio-text)]">
              글꼴 조합 · 여백 리듬
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              {TYPOGRAPHY_PAIRINGS.map((tp) => {
                const active =
                  project.designSystem.typography.headingFont === tp.headingFont &&
                  project.designSystem.typography.scale === tp.scale;
                return (
                  <button
                    key={tp.id}
                    type="button"
                    onClick={() =>
                      useStudioStore.getState().setTypographyPairing({
                        headingFont: tp.headingFont,
                        bodyFont: tp.bodyFont,
                        monoFont: tp.monoFont,
                        scale: tp.scale,
                      })
                    }
                    className={`rounded-[7px] border p-2 text-left transition ${
                      active
                        ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)]'
                        : 'border-[var(--studio-border)] bg-[var(--studio-surface-subtle)]'
                    }`}
                  >
                    <div className="text-[11px] font-bold" style={{ fontFamily: tp.headingFont }}>
                      {tp.koName}
                    </div>
                    <div className="mt-0.5 truncate text-[9.5px] text-[var(--studio-text-muted)]">
                      {tp.desc}
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="grid grid-cols-3 gap-1 pt-1">
              {RHYTHM_PRESETS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() =>
                    useStudioStore
                      .getState()
                      .updateDials({ density: r.density, roundness: r.roundness })
                  }
                  className="rounded-[6px] bg-[var(--studio-elevated)] py-1.5 text-[10.5px] font-semibold text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                >
                  {r.koName}
                </button>
              ))}
            </div>
          </section>

          {/* 24 Curated Theme Presets */}
          <section className="space-y-1.5">
            <h3 className="text-[11px] font-bold text-[var(--studio-text)]">
              큐레이션 테마 ({THEME_PRESETS.length}종)
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              {THEME_PRESETS.map((preset) => {
                const active = project.designSystem.presetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => useStudioStore.getState().applyThemePreset(preset.id)}
                    className={`flex flex-col gap-1.5 rounded-[7px] border p-2 text-left transition ${
                      active
                        ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)]'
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
                          className="h-3 w-3 rounded-full border border-black/20"
                          style={{ background: hex }}
                        />
                      ))}
                    </div>
                    <div className="truncate text-[10.5px] font-semibold">{preset.koName}</div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* =================================================================
          TAB 6: SMART BRAND KIT + 15 INDUSTRY CONTENT PACKS
         ================================================================= */}
      {leftTab === 'brand' && (
        <div className="flex-1 space-y-3.5 overflow-y-auto p-3 text-[11.5px]">
          <div className="rounded-[9px] border border-[var(--studio-accent)]/30 bg-[var(--studio-accent-soft)] p-2.5 text-[10.5px] leading-relaxed text-[var(--studio-text)]">
            브랜드 이름과 업종을 한 번만 고르면{' '}
            <strong>모든 템플릿·섹션의 제목, 메뉴, 지표, 색상</strong>이 내 서비스에 맞게 자동
            치환됩니다.
          </div>

          <section className="space-y-2">
            <label className="block space-y-1">
              <span className="text-[10.5px] font-semibold text-[var(--studio-text-secondary)]">
                브랜드 · 서비스 이름
              </span>
              <input
                value={brandDraft.brandName}
                onChange={(e) => setBrandDraft((d) => ({ ...d, brandName: e.target.value }))}
                placeholder="예: 성수 로스터리, 펄스플로우"
                className="h-8 w-full rounded-[7px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-2.5 text-[12px] font-semibold focus:border-[var(--studio-accent)] focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-[10.5px] font-semibold text-[var(--studio-text-secondary)]">
                한 줄 소개 (서브 카피)
              </span>
              <textarea
                rows={2}
                value={brandDraft.tagline}
                onChange={(e) => setBrandDraft((d) => ({ ...d, tagline: e.target.value }))}
                placeholder="핵심 가치를 한 문장으로 적으세요"
                className="w-full rounded-[7px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-2 text-[11.5px] focus:border-[var(--studio-accent)] focus:outline-none"
              />
            </label>

            <div className="flex items-center gap-2">
              <label className="relative h-8 w-10 shrink-0 cursor-pointer overflow-hidden rounded-[7px] border border-[var(--studio-border-strong)]">
                <input
                  type="color"
                  value={brandDraft.accentColor}
                  onChange={(e) => setBrandDraft((d) => ({ ...d, accentColor: e.target.value }))}
                  aria-label="브랜드 대표 색상"
                  className="absolute -inset-2 h-12 w-12 cursor-pointer opacity-0"
                />
                <span
                  className="block h-full w-full"
                  style={{ background: brandDraft.accentColor }}
                />
              </label>
              <button
                type="button"
                onClick={() => setBrandDraft((d) => ({ ...d, darkMode: !d.darkMode }))}
                className="h-8 flex-1 rounded-[7px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-2.5 text-[11px] font-semibold"
              >
                {brandDraft.darkMode ? '🌙 다크 모드 베이스' : '☀️ 라이트 모드 베이스'}
              </button>
            </div>
          </section>

          {/* 15 Industry Content Packs */}
          <section className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold">업종 콘텐츠 팩 (클릭 시 즉시 미리채움)</span>
              <span className="font-mono text-[9.5px] text-[var(--studio-text-muted)]">
                {INDUSTRY_CONTENT_PACKS.length}종
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {INDUSTRY_CONTENT_PACKS.map((pack) => {
                const active = brandDraft.industryId === pack.id;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => {
                      const next: BrandKitConfig = {
                        ...brandDraft,
                        industryId: pack.id,
                        brandName:
                          brandDraft.brandName ===
                          getIndustryContentPack(brandDraft.industryId).brandSample
                            ? pack.brandSample
                            : brandDraft.brandName,
                        tagline: pack.tagline,
                        accentColor: pack.recommendedAccent,
                        darkMode: pack.defaultDark,
                        logoEmoji: pack.emoji,
                      };
                      setBrandDraft(next);
                      handleApplyBrandKit(next);
                    }}
                    className={`flex items-center gap-1.5 rounded-[7px] border px-2 py-2 text-left transition ${
                      active
                        ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)]'
                        : 'border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] hover:border-[var(--studio-border-strong)]'
                    }`}
                  >
                    <span className="text-[13px]">{pack.emoji}</span>
                    <span className="truncate text-[10.5px] font-semibold">
                      {pack.label.split('·')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <label className="flex cursor-pointer items-center gap-2 rounded-[7px] bg-[var(--studio-surface-subtle)] px-2.5 py-2 text-[10.5px]">
            <input
              type="checkbox"
              checked={protectManualEdits}
              onChange={(e) => setProtectManualEdits(e.target.checked)}
              className="accent-[#ff5436]"
            />
            <span className="text-[var(--studio-text-secondary)]">
              내가 직접 수정한 글자는 덮어쓰지 않고 유지
            </span>
          </label>

          <button
            type="button"
            onClick={() => handleApplyBrandKit()}
            className="flex h-10 w-full items-center justify-center gap-1.5 rounded-[9px] bg-[var(--studio-accent)] text-[12px] font-bold text-white shadow-xs transition hover:bg-[var(--studio-accent-hover)]"
          >
            <Sparkles className="h-4 w-4" />
            <span>전체 화면에 내 브랜드 자동 적용</span>
          </button>
        </div>
      )}

      {/* Fallback if user somehow lands on assets/layers in Easy Mode */}
      {(leftTab === 'assets' || leftTab === 'layers') && (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center text-xs text-[var(--studio-text-muted)]">
          <Layers className="h-6 w-6 opacity-60" />
          <p>좌측 메뉴에서 템플릿·섹션·스타일을 선택하세요.</p>
        </div>
      )}
    </aside>
  );
}
