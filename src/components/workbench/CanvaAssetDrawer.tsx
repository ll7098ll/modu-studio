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
  Shuffle,
  Smartphone,
  Sparkles,
  Star,
  Tablet,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { type TemplateFacet, templateMatchesFacet } from '@/components/preview/templatePreview';
import { Chip, ChipRow, IconButton, PanelHeader, SearchInput, Segmented } from '@/components/ui';
import { GuidePanel } from '@/components/workbench/GuidePanel';
import { detectVisualSections } from '@/engines/auto-apply/sectionStack';
import { evaluateBlockComposition } from '@/engines/composability/matrix';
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
import { ALL_CATALOG_ITEMS, getCatalogItem, searchCatalog } from '@/registry/catalog';
import {
  CATEGORY_EASY_NAME,
  ELEMENT_GROUPS,
  easyText,
  getEasyElement,
  POPULAR_ELEMENT_TYPES,
  SECTION_GROUPS,
} from '@/registry/easyLanguage';
import { SECTION_RECIPES, type SectionCategoryId } from '@/registry/sections/sectionRecipes';
import { TEXT_PAIRINGS } from '@/registry/sections/textPairings';
import { STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import { THEME_PRESETS } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { BrandKitConfig } from '@/types/studio';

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
  const setLeftTab = useCanvasSessionStore((s) => s.setLeftTab);
  const toggleLeftPanel = useCanvasSessionStore((s) => s.toggleLeftPanel);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const selectedIds = useCanvasSessionStore((s) => s.selectedIds);
  const pendingSectionInsertIndex = useCanvasSessionStore((s) => s.pendingSectionInsertIndex);
  const setPendingSectionInsertIndex = useCanvasSessionStore((s) => s.setPendingSectionInsertIndex);
  const triggerFitViewport = useCanvasSessionStore((s) => s.triggerFitViewport);

  const project = useStudioStore((s) => s.project);
  const artboard = project.artboards[project.activeArtboardId];
  const customPrefabs = useStudioStore((s) => s.customPrefabs);

  const [tplFacet, setTplFacet] = useState<TemplateFacet>('all');
  const [tplDevice, setTplDevice] = useState<'all' | 'desktop' | 'tablet' | 'mobile'>('all');
  const [tplQuery, setTplQuery] = useState('');
  const [tplLimit, setTplLimit] = useState(24);
  const [previewWithBrand, setPreviewWithBrand] = useState(true);

  const [secGroup, setSecGroup] = useState<string>('all');
  const [secCategory, setSecCategory] = useState<SectionCategoryId | 'all'>('all');
  const [secQuery, setSecQuery] = useState('');

  const [elemGroup, setElemGroup] = useState('popular');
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

  const activeSecGroup = SECTION_GROUPS.find((g) => g.id === secGroup) ?? null;

  const filteredSections = useMemo(() => {
    const searching = secQuery.trim().length > 0;
    return SECTION_RECIPES.filter((r) => {
      if (!searching) {
        if (secCategory !== 'all') {
          if (r.category !== secCategory) return false;
        } else if (activeSecGroup && !activeSecGroup.categories.includes(r.category)) {
          return false;
        }
      }
      return matchesKoreanQuery(
        `${r.koName} ${easyText(r.koName)} ${r.description} ${r.tags.join(' ')}`,
        secQuery,
      );
    });
  }, [activeSecGroup, secCategory, secQuery]);

  const activeElemGroup = ELEMENT_GROUPS.find((g) => g.id === elemGroup) ?? ELEMENT_GROUPS[0];

  const filteredElements = useMemo(() => {
    const base = ALL_CATALOG_ITEMS.filter((item) => item.category !== 'ux');
    if (elemQuery.trim()) return searchCatalog(elemQuery, 'all', 'all', base);
    const pool = base.filter(activeElemGroup.match);
    if (activeElemGroup.id === 'popular') {
      pool.sort(
        (a, b) => POPULAR_ELEMENT_TYPES.indexOf(a.type) - POPULAR_ELEMENT_TYPES.indexOf(b.type),
      );
    }
    return pool;
  }, [activeElemGroup, elemQuery]);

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
    guide: { title: '길 안내', sub: '다음에 넣을 것을 차례로 알려 드려요' },
    templates: { title: '템플릿', sub: '완성된 화면을 골라서 시작해요' },
    sections: { title: '섹션', sub: '누르면 화면 아래에 차곡차곡 쌓여요' },
    elements: { title: '요소', sub: '버튼, 카드 같은 낱개 부품이에요' },
    text: { title: '글자', sub: '크기와 간격이 맞춰진 글자 묶음이에요' },
    styles: { title: '분위기', sub: '누를 때마다 전체 느낌이 바뀌어요' },
    brand: { title: '내 브랜드', sub: '이름과 업종을 넣으면 내용이 채워져요' },
  };

  const headerInfo = tabHeading[leftTab] ?? tabHeading.guide;

  const armedSlotBanner =
    pendingSectionInsertIndex !== null ? (
      <div className="flex items-center justify-between gap-2 rounded-ui border border-[var(--studio-accent)] bg-[var(--studio-accent-soft)] px-3 py-2 text-ui-sm font-semibold text-[var(--studio-accent-text)]">
        <span>고르면 화면에 표시한 자리에 들어가요</span>
        <button
          type="button"
          aria-label="자리 선택 취소"
          onClick={() => setPendingSectionInsertIndex(null)}
          className="rounded p-0.5 hover:bg-black/10"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    ) : null;

  /**
   * Puts one element where it belongs instead of floating it at the bottom:
   *  1. inside the selected box, when that box has a matching slot
   *  2. at the slot the user marked on the canvas
   *  3. right under the block they are working on, else at the end of the page
   * In every case it is aligned to the page's content edge and nothing overlaps.
   */
  const handleAddElement = (type: string, easyName: string) => {
    if (!artboard) return;
    const item = getCatalogItem(type);
    if (!item) return;
    const selectedNode = selectedIds.length === 1 ? artboard.nodes[selectedIds[0]] : undefined;

    if (selectedNode && pendingSectionInsertIndex === null) {
      const hostItem = getCatalogItem(selectedNode.componentType);
      // Only real boxes (cards, frames) take things inside. A finished section also has slots —
      // its picture area, for one — and dropping a button there would replace the picture.
      const candidate = hostItem?.isContainer
        ? evaluateBlockComposition(selectedNode, hostItem, item, undefined, artboard.nodes)
        : null;
      if (candidate?.kind === 'socket') {
        const id = useStudioStore
          .getState()
          .addBlockAt(type, selectedNode.bounds.x + 12, selectedNode.bounds.y + 12, candidate);
        selectOnly(id);
        toast.success(`"${easyName}"을(를) 고른 블록 안에 넣었어요.`);
        return;
      }
    }

    const sections = detectVisualSections(artboard);
    const selectedSection = selectedNode
      ? sections.findIndex((sec) => sec.nodeIds.includes(selectedNode.id))
      : -1;
    const insertIndex =
      pendingSectionInsertIndex ?? (selectedSection >= 0 ? selectedSection + 1 : undefined);
    const id = useStudioStore.getState().insertElementInFlow(type, insertIndex);
    setPendingSectionInsertIndex(null);
    if (id) selectOnly(id);
    toast.success(
      pendingSectionInsertIndex !== null
        ? `"${easyName}"을(를) 표시한 자리에 넣었어요.`
        : selectedSection >= 0
          ? `"${easyName}"을(를) 고른 블록 바로 아래에 넣었어요.`
          : `"${easyName}"을(를) 맨 아래에 넣었어요.`,
    );
  };

  return (
    <aside className="flex h-full flex-col border-r border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)] select-none">
      <PanelHeader
        title={headerInfo.title}
        description={headerInfo.sub}
        action={
          <IconButton label="서랍 접기" onClick={toggleLeftPanel}>
            <PanelLeftClose className="h-[18px] w-[18px]" />
          </IconButton>
        }
      />

      {/* =================================================================
          TAB 1: VISUAL TEMPLATES (76+ Templates, Apply to Page OR Add Page)
         ================================================================= */}
      {leftTab === 'templates' && (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="space-y-2 border-b border-[var(--studio-border)] p-3">
            <SearchInput
              value={tplQuery}
              onChange={setTplQuery}
              placeholder="카페, 쇼핑몰, 예약… 무엇을 만드나요?"
            />
            <Segmented
              label="기기"
              size="sm"
              value={tplDevice}
              options={[
                { value: 'all', label: '전체' },
                { value: 'desktop', label: '컴퓨터' },
                { value: 'tablet', label: '태블릿' },
                { value: 'mobile', label: '휴대폰' },
              ]}
              onChange={(dev) => {
                setTplDevice(dev);
                setTplLimit(24);
              }}
            />
            <ChipRow>
              {TEMPLATE_CHIPS.map((c) => (
                <Chip
                  key={c.id}
                  selected={tplFacet === c.id}
                  onClick={() => {
                    setTplFacet(c.id);
                    setTplLimit(24);
                  }}
                >
                  {c.label}
                </Chip>
              ))}
            </ChipRow>

            {project.brandKit && (
              <label className="flex cursor-pointer items-center justify-between rounded-[6px] bg-[var(--studio-surface-subtle)] px-2 py-1 text-ui-sm">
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

          <div className="flex-1 space-y-2.5 overflow-y-auto p-3">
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
                        <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-[5px] bg-black/70 px-1.5 py-0.5 text-ui-xs font-semibold text-white backdrop-blur-xs">
                          {isMobile ? (
                            <Smartphone className="h-3 w-3" />
                          ) : isTablet ? (
                            <Tablet className="h-3 w-3" />
                          ) : (
                            <Monitor className="h-3 w-3" />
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
                            className="flex-1 rounded-[8px] bg-[var(--studio-accent)] py-2 text-ui-sm font-bold text-white shadow-xs hover:bg-[var(--studio-accent-hover)]"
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
                            className="flex items-center gap-1 rounded-[8px] bg-white/92 px-2.5 py-2 text-ui-sm font-bold text-slate-900 hover:bg-white"
                          >
                            <FilePlus2 className="h-3.5 w-3.5" />
                            <span>새 페이지</span>
                          </button>
                        </div>
                      </div>

                      <div className="p-3">
                        <div className="truncate text-ui-md font-bold text-[var(--studio-text)]">
                          {tpl.koName}
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-ui-xs text-[var(--studio-text-muted)]">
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
                    className="w-full rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] py-2 text-ui-sm font-semibold text-[var(--studio-text-secondary)] hover:border-[var(--studio-accent)] hover:text-[var(--studio-text)]"
                  >
                    템플릿 더 보기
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
      {leftTab === 'guide' && (
        <GuidePanel
          key={project.id}
          onBrowseCategory={(category) => {
            const group = SECTION_GROUPS.find((g) => g.categories.includes(category));
            setSecGroup(group?.id ?? 'all');
            setSecCategory(category);
            setSecQuery('');
            setLeftTab('sections');
          }}
        />
      )}

      {leftTab === 'sections' && (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="space-y-2 border-b border-[var(--studio-border)] p-3">
            {armedSlotBanner}

            <SearchInput
              value={secQuery}
              onChange={setSecQuery}
              placeholder="소개, 가격표, 후기, 차트…"
            />
            <ChipRow>
              <Chip
                selected={secGroup === 'all'}
                onClick={() => {
                  setSecGroup('all');
                  setSecCategory('all');
                }}
              >
                전체
              </Chip>
              {SECTION_GROUPS.map((group) => (
                <Chip
                  key={group.id}
                  selected={secGroup === group.id}
                  title={group.hint}
                  onClick={() => {
                    setSecGroup(group.id);
                    setSecCategory('all');
                  }}
                >
                  {group.label}
                </Chip>
              ))}
            </ChipRow>
            {activeSecGroup && activeSecGroup.categories.length > 1 && (
              <ChipRow wrap>
                <Chip selected={secCategory === 'all'} onClick={() => setSecCategory('all')}>
                  모두
                </Chip>
                {activeSecGroup.categories.map((cat) => (
                  <Chip
                    key={cat}
                    selected={secCategory === cat}
                    onClick={() => setSecCategory(cat)}
                  >
                    {CATEGORY_EASY_NAME[cat]}
                  </Chip>
                ))}
              </ChipRow>
            )}
            <p className="text-ui-sm text-[var(--studio-text-secondary)]">
              {activeSecGroup
                ? activeSecGroup.hint
                : '페이지의 어디에 놓이는지에 따라 묶어 두었어요. 누르면 아래에 쌓여요.'}
            </p>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto p-3">
            {filteredSections.map((recipe) => {
              const handleInsertSection = () => {
                const id = useStudioStore
                  .getState()
                  .insertSectionRecipe(recipe.id, pendingSectionInsertIndex ?? undefined);
                setPendingSectionInsertIndex(null);
                if (id) selectOnly(id);
                toast.success(`"${easyText(recipe.koName)}" 섹션을 넣었어요.`);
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
                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-[6px] bg-[var(--studio-accent)] px-2 py-1 text-ui-xs font-bold text-white opacity-0 shadow-xs transition-opacity group-hover:opacity-100">
                      <Plus className="h-3.5 w-3.5" /> 넣기
                    </span>
                  </div>
                  <div className="p-3">
                    <div className="truncate text-ui-md font-bold text-[var(--studio-text)]">
                      {easyText(recipe.koName)}
                    </div>
                    <div className="mt-0.5 line-clamp-2 text-ui-sm text-[var(--studio-text-secondary)]">
                      {easyText(recipe.description)}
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
          <div className="space-y-2 border-b border-[var(--studio-border)] p-3">
            <Segmented
              label="요소 종류"
              size="sm"
              value={showSavedElements ? 'saved' : 'basic'}
              options={[
                { value: 'basic', label: '기본 요소' },
                { value: 'saved', label: `내 저장함 (${customPrefabs.length})` },
              ]}
              onChange={(v) => setShowSavedElements(v === 'saved')}
            />
            {!showSavedElements && (
              <>
                {armedSlotBanner}
                <SearchInput
                  value={elemQuery}
                  onChange={setElemQuery}
                  placeholder="버튼, 차트, 표, 검색창…"
                />
                <ChipRow>
                  {ELEMENT_GROUPS.map((g) => (
                    <Chip
                      key={g.id}
                      selected={!elemQuery.trim() && elemGroup === g.id}
                      title={g.hint}
                      onClick={() => {
                        setElemGroup(g.id);
                        setElemQuery('');
                        setElemLimit(48);
                      }}
                    >
                      {g.label}
                    </Chip>
                  ))}
                </ChipRow>
                <p className="text-ui-sm text-[var(--studio-text-secondary)]">
                  {elemQuery.trim() ? '찾은 결과예요.' : activeElemGroup.hint}
                </p>
              </>
            )}
          </div>

          {showSavedElements ? (
            <div className="flex-1 space-y-2 overflow-y-auto p-3">
              {customPrefabs.length === 0 ? (
                <div className="rounded-[10px] border border-dashed border-[var(--studio-border-strong)] p-5 text-center text-xs text-[var(--studio-text-muted)]">
                  <Star className="mx-auto mb-2 h-5 w-5 text-[var(--studio-warn)]" />
                  <div className="font-semibold text-[var(--studio-text)]">
                    저장된 요소 세트가 없습니다
                  </div>
                  <p className="mt-1 text-ui-sm">
                    자주 쓰는 조합을 저장해두면 여기서 클릭 한 번에 꺼내 쓸 수 있습니다.
                  </p>
                </div>
              ) : (
                customPrefabs.map((prefab) => (
                  <div
                    key={prefab.id}
                    className="flex items-center justify-between rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-3 hover:border-[var(--studio-accent)]"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        const id = useStudioStore.getState().instantiatePrefab(prefab.id, 60, 80);
                        if (id) selectOnly(id);
                      }}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="truncate text-ui-md font-semibold">{prefab.name}</div>
                      <div className="font-mono text-ui-xs text-[var(--studio-text-muted)]">
                        {Object.keys(prefab.nodes).length}개 블록
                      </div>
                    </button>
                    <button
                      type="button"
                      aria-label="삭제"
                      onClick={() => useStudioStore.getState().deletePrefab(prefab.id)}
                      className="rounded p-1 text-[var(--studio-text-muted)] hover:text-[var(--studio-danger)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="grid flex-1 auto-rows-max grid-cols-2 gap-2 overflow-y-auto p-3">
              {filteredElements.slice(0, elemLimit).map((item) => {
                const easy = getEasyElement(item);
                return (
                  <button
                    key={item.type}
                    type="button"
                    draggable
                    title={`전문 용어: ${easy.proName}`}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/x-modu-component', item.type);
                      e.dataTransfer.effectAllowed = 'copy';
                    }}
                    onClick={() => handleAddElement(item.type, easy.name)}
                    className="flex h-[150px] flex-col items-center rounded-ui border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2.5 text-center transition-colors hover:border-[var(--studio-accent)] hover:bg-[var(--studio-elevated)]"
                  >
                    <div className="flex h-[58px] shrink-0 items-center justify-center">
                      <MiniComponentGlyph type={item.type} category={item.category} />
                    </div>
                    <div className="w-full min-w-0">
                      <div className="truncate text-ui-sm font-bold text-[var(--studio-text)]">
                        {easy.name}
                      </div>
                      <div className="mt-0.5 line-clamp-2 text-ui-xs leading-[1.4] text-[var(--studio-text-secondary)]">
                        {easy.when}
                      </div>
                    </div>
                  </button>
                );
              })}
              {filteredElements.length > elemLimit && (
                <button
                  type="button"
                  onClick={() => setElemLimit((n) => n + 48)}
                  className="col-span-2 rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] py-2 text-ui-sm font-semibold text-[var(--studio-text-secondary)] hover:border-[var(--studio-accent)] hover:text-[var(--studio-text)]"
                >
                  더 보기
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
        <div className="flex-1 space-y-2 overflow-y-auto p-3">
          <div className="rounded-[8px] bg-[var(--studio-surface-subtle)] px-2.5 py-2 text-ui-sm text-[var(--studio-text-secondary)]">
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
                <span className="rounded bg-[var(--studio-accent-soft)] px-1.5 py-0.5 text-ui-xs font-bold text-[var(--studio-accent)]">
                  {tp.badge}
                </span>
                <span className="text-ui-xs font-semibold text-[var(--studio-accent)] opacity-0 transition-opacity group-hover:opacity-100">
                  + 추가
                </span>
              </div>
              <div className="text-ui-lg leading-snug font-extrabold tracking-[-0.02em] text-[var(--studio-text)]">
                {tp.previewTitle}
              </div>
              <div className="text-ui-sm text-[var(--studio-text-muted)]">{tp.previewSub}</div>
            </button>
          ))}
        </div>
      )}

      {/* =================================================================
          TAB 5: 4-AXIS AUTO STYLE REMIX + IMAGE-TO-THEME + 24 THEMES
         ================================================================= */}
      {leftTab === 'styles' && (
        <div className="flex-1 space-y-4 overflow-y-auto p-3 text-ui-md">
          {/* 1-Click Magic Shuffle Buttons */}
          <section className="space-y-1.5">
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleFullStyleShuffle(false)}
                className="flex h-10 items-center justify-center gap-1.5 rounded-ui bg-[var(--studio-accent)] px-2 text-ui-md font-bold text-white shadow-xs transition hover:bg-[var(--studio-accent-hover)]"
              >
                <Dices className="h-4 w-4" />
                <span>분위기 셔플</span>
              </button>
              <button
                type="button"
                onClick={() => handleFullStyleShuffle(true)}
                className="flex h-10 items-center justify-center gap-1.5 rounded-ui border border-[var(--studio-border-strong)] bg-[var(--studio-elevated)] px-2 text-ui-md font-semibold text-[var(--studio-text)] transition hover:border-[var(--studio-accent)]"
              >
                <Shuffle className="h-4 w-4 text-[var(--studio-accent)]" />
                <span>같은 색 변주</span>
              </button>
            </div>
            <p className="text-ui-xs text-[var(--studio-text-muted)]">
              누를 때마다 배색·질감·폰트가 WCAG 가독성 기준에 맞춰 자동 조합됩니다.
            </p>
          </section>

          {/* Image / Screenshot -> Auto Theme Extractor */}
          <section className="space-y-2 rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-ui-sm font-bold">
                <ImagePlus className="h-4 w-4 text-[var(--studio-socket)]" />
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
              <span className="text-ui-sm font-semibold">
                {extracting ? '색상 분석 중...' : '로고 · 마음에 드는 앱 캡처 올리기'}
              </span>
              <span className="text-ui-xs text-[var(--studio-text-muted)]">
                클릭 또는 드래그 시 전체 배색 자동 생성
              </span>
            </button>

            {extractedTheme && (
              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-ui-xs text-[var(--studio-text-muted)]">추출 색감:</span>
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
                            className="h-3.5 w-3.5 rounded-full border border-black/15"
                            style={{ background: c }}
                          />
                        ))}
                      </div>
                      <div className="mt-1 truncate text-ui-sm font-bold">{v.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Color Harmony Rule Chips */}
          <section className="space-y-1.5">
            <h3 className="text-ui-sm font-bold text-[var(--studio-text)]">배색 조화 규칙</h3>
            <div className="grid grid-cols-3 gap-1">
              {COLOR_HARMONY_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleApplyHarmony(m.id)}
                  className={`rounded-[6px] py-1.5 text-ui-xs font-semibold transition ${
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
            <h3 className="text-ui-sm font-bold text-[var(--studio-text)]">표면 질감 스타일</h3>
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
                      <div className="text-ui-sm font-bold">{s.koName}</div>
                      <div className="truncate text-ui-xs text-[var(--studio-text-muted)]">
                        {s.desc}
                      </div>
                    </div>
                    {active && <Check className="h-4 w-4 shrink-0 text-[var(--studio-accent)]" />}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Typography Pairing & Rhythm */}
          <section className="space-y-1.5">
            <h3 className="text-ui-sm font-bold text-[var(--studio-text)]">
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
                    <div className="text-ui-sm font-bold" style={{ fontFamily: tp.headingFont }}>
                      {tp.koName}
                    </div>
                    <div className="mt-0.5 truncate text-ui-xs text-[var(--studio-text-muted)]">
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
                  className="rounded-[6px] bg-[var(--studio-elevated)] py-1.5 text-ui-sm font-semibold text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                >
                  {r.koName}
                </button>
              ))}
            </div>
          </section>

          {/* 24 Curated Theme Presets */}
          <section className="space-y-1.5">
            <h3 className="text-ui-sm font-bold text-[var(--studio-text)]">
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
                          className="h-3.5 w-3.5 rounded-full border border-black/20"
                          style={{ background: hex }}
                        />
                      ))}
                    </div>
                    <div className="truncate text-ui-sm font-semibold">{preset.koName}</div>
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
        <div className="flex-1 space-y-3.5 overflow-y-auto p-3 text-ui-md">
          <div className="rounded-[9px] border border-[var(--studio-accent)]/30 bg-[var(--studio-accent-soft)] p-3 text-ui-sm leading-relaxed text-[var(--studio-text)]">
            브랜드 이름과 업종을 한 번만 고르면{' '}
            <strong>모든 템플릿·섹션의 제목, 메뉴, 지표, 색상</strong>이 내 서비스에 맞게 자동
            치환됩니다.
          </div>

          <section className="space-y-2">
            <label className="block space-y-1">
              <span className="text-ui-sm font-semibold text-[var(--studio-text-secondary)]">
                브랜드 · 서비스 이름
              </span>
              <input
                value={brandDraft.brandName}
                onChange={(e) => setBrandDraft((d) => ({ ...d, brandName: e.target.value }))}
                placeholder="예: 성수 로스터리, 펄스플로우"
                className="h-10 w-full rounded-ui border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-2.5 text-ui-md font-semibold focus:border-[var(--studio-accent)] focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-ui-sm font-semibold text-[var(--studio-text-secondary)]">
                한 줄 소개 (서브 카피)
              </span>
              <textarea
                rows={2}
                value={brandDraft.tagline}
                onChange={(e) => setBrandDraft((d) => ({ ...d, tagline: e.target.value }))}
                placeholder="핵심 가치를 한 문장으로 적으세요"
                className="w-full rounded-[7px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-2 text-ui-md focus:border-[var(--studio-accent)] focus:outline-none"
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
                className="h-8 flex-1 rounded-[7px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-2.5 text-ui-sm font-semibold"
              >
                {brandDraft.darkMode ? '🌙 다크 모드 베이스' : '☀️ 라이트 모드 베이스'}
              </button>
            </div>
          </section>

          {/* 15 Industry Content Packs */}
          <section className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-ui-sm font-bold">업종 콘텐츠 팩 (클릭 시 즉시 미리채움)</span>
              <span className="font-mono text-ui-xs text-[var(--studio-text-muted)]">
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
                    <span className="text-ui-lg">{pack.emoji}</span>
                    <span className="truncate text-ui-sm font-semibold">
                      {pack.label.split('·')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <label className="flex cursor-pointer items-center gap-2 rounded-[7px] bg-[var(--studio-surface-subtle)] px-2.5 py-2 text-ui-sm">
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
            className="flex h-11 w-full items-center justify-center gap-1.5 rounded-ui bg-[var(--studio-accent)] text-ui-md font-bold text-white shadow-xs transition hover:bg-[var(--studio-accent-hover)]"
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
