import {
  Bookmark,
  Check,
  Copy,
  Download,
  FolderOpen,
  Grid2X2,
  LayoutTemplate,
  List,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  Wand2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';
import { SiteDialog } from '@/components/layout/SiteDialog';
import {
  btnPrimary,
  btnSecondary,
  btnSmall,
  formatRelativeTime,
  iconButton,
  inputBase,
  pageLead,
  pageTitle,
  segmentGroup,
  segmentItem,
  siteContainer,
  TECH_STACK_LABELS,
} from '@/components/layout/siteUi';
import { ArtboardThumbnail } from '@/components/preview/StaticArtboard';
import { countBlocks, getEntryArtboard } from '@/components/preview/templatePreview';
import { exportProjectJsonFile, parseImportedProjectJson } from '@/engines/handoff/exportHandoff';
import type { StoredProjectRecord } from '@/engines/persistence/db';
import { STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

export function ProjectsHubPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeProjectId = useStudioStore((s) => s.project.id);
  const savedProjects = useStudioStore((s) => s.savedProjects);
  const customPrefabs = useStudioStore((s) => s.customPrefabs);
  const refreshSavedProjects = useStudioStore((s) => s.refreshSavedProjects);
  const createNewProject = useStudioStore((s) => s.createNewProject);
  const importProject = useStudioStore((s) => s.importProject);
  const duplicateSavedProject = useStudioStore((s) => s.duplicateSavedProject);
  const renameSavedProject = useStudioStore((s) => s.renameSavedProject);
  const deleteSavedProject = useStudioStore((s) => s.deleteSavedProject);
  const deletePrefab = useStudioStore((s) => s.deletePrefab);
  const setKickoffWizardOpen = useCanvasSessionStore((s) => s.setKickoffWizardOpen);

  const [tab, setTab] = useState<'projects' | 'prefabs'>('projects');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'updated' | 'name'>('updated');
  const [query, setQuery] = useState('');
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<StoredProjectRecord | null>(null);

  useEffect(() => {
    document.title = '내 프로젝트 · Modu';
    void refreshSavedProjects();
  }, [refreshSavedProjects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = savedProjects.filter((rec) => {
      if (!q) return true;
      return (
        rec.name.toLowerCase().includes(q) ||
        rec.data.description.toLowerCase().includes(q) ||
        (TECH_STACK_LABELS[rec.data.techStack] ?? '').toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) =>
      sortBy === 'name'
        ? a.name.localeCompare(b.name, 'ko')
        : new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  }, [savedProjects, query, sortBy]);

  const handleCreateBlank = async () => {
    const id = await createNewProject({ templateId: 'blank-sandbox', name: '새 UI 프로젝트' });
    toast.success('새 빈 캔버스 프로젝트를 만들었습니다.');
    navigate(`/studio/${id}`);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseImportedProjectJson(text);
      const id = await importProject(parsed);
      toast.success(`"${parsed.name}" 프로젝트를 가져왔습니다.`);
      navigate(`/studio/${id}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : '프로젝트 파일을 불러오지 못했습니다.');
    }
  };

  const handleDuplicate = async (rec: StoredProjectRecord) => {
    const copyId = await duplicateSavedProject(rec.id);
    if (copyId) toast.success(`"${rec.name}"을(를) 복제했습니다.`);
  };

  const startRename = (rec: StoredProjectRecord) => {
    setRenamingId(rec.id);
    setRenameDraft(rec.name);
  };

  const commitRename = async () => {
    if (!renamingId) return;
    const trimmed = renameDraft.trim();
    const id = renamingId;
    setRenamingId(null);
    if (!trimmed) return;
    await renameSavedProject(id, trimmed);
    toast.success('프로젝트 이름을 변경했습니다.');
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const name = deleteTarget.name;
    await deleteSavedProject(deleteTarget.id);
    setDeleteTarget(null);
    toast.success(`"${name}" 프로젝트를 삭제했습니다.`);
  };

  const handleStartQuickTemplate = async (templateId: string) => {
    const id = await createNewProject({ templateId });
    navigate(`/studio/${id}`);
  };

  return (
    <div className="py-10 md:py-14">
      <div className={siteContainer}>
        {/* Page Header + Quick Actions */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--studio-border)] pb-8 lg:flex-row lg:items-end">
          <div>
            <h1 className={pageTitle}>내 프로젝트</h1>
            <p className={pageLead}>
              이 브라우저에 자동 저장된 프로젝트와 재사용 컴포넌트를 관리합니다. 파일로 백업하거나
              스튜디오에서 바로 이어서 편집하세요.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => void handleCreateBlank()} className={btnPrimary}>
              <Plus className="h-4 w-4" />
              <span>빈 캔버스</span>
            </button>
            <button
              type="button"
              onClick={() => setKickoffWizardOpen(true)}
              className={btnSecondary}
            >
              <Wand2 className="h-4 w-4 text-[var(--studio-component)]" />
              <span>60초 마법사</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={btnSecondary}
            >
              <Upload className="h-4 w-4" />
              <span>.modu.json 가져오기</span>
            </button>
            <Link to="/templates" className={btnSecondary}>
              <LayoutTemplate className="h-4 w-4" />
              <span>템플릿에서 시작</span>
            </Link>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.modu.json,.forma.json,.blockspec.json"
              onChange={(e) => void handleFileChange(e)}
              className="hidden"
            />
          </div>
        </div>

        {/* Sub-navigation Tabs & Filter Toolbar */}
        <div className="mt-6 flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div className={segmentGroup} role="tablist" aria-label="워크스페이스 분류">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'projects'}
              onClick={() => setTab('projects')}
              className={segmentItem(tab === 'projects')}
            >
              프로젝트 ({savedProjects.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'prefabs'}
              onClick={() => setTab('prefabs')}
              className={segmentItem(tab === 'prefabs')}
            >
              저장된 프리팹 ({customPrefabs.length})
            </button>
          </div>

          {tab === 'projects' && (
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[220px] flex-1 sm:w-64 sm:flex-none">
                <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[var(--studio-text-muted)]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="프로젝트 이름, 설명 검색"
                  aria-label="프로젝트 검색"
                  className={`${inputBase} h-9 pr-8 pl-9 text-[13px]`}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="검색어 지우기"
                    className="absolute top-2 right-2 rounded p-1 text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'updated' | 'name')}
                aria-label="정렬 기준"
                className="h-9 rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-2.5 text-[13px] text-[var(--studio-text-secondary)] focus:border-[var(--studio-accent)] focus:outline-none"
              >
                <option value="updated">최근 수정순</option>
                <option value="name">이름순</option>
              </select>

              <div className={segmentGroup} role="toolbar" aria-label="보기 방식">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  aria-label="그리드 보기"
                  className={`${segmentItem(viewMode === 'grid')} px-2`}
                >
                  <Grid2X2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  aria-label="리스트 보기"
                  className={`${segmentItem(viewMode === 'list')} px-2`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Projects Tab */}
        {tab === 'projects' && (
          <div className="mt-6">
            {filteredProjects.length === 0 ? (
              <div className="rounded-[14px] border border-dashed border-[var(--studio-border-strong)] bg-[var(--studio-surface-subtle)] p-10 text-center">
                <FolderOpen className="mx-auto h-8 w-8 text-[var(--studio-text-muted)]" />
                <h2 className="mt-3 text-[16px] font-bold">
                  {query
                    ? '검색과 일치하는 프로젝트가 없습니다'
                    : '아직 저장된 프로젝트가 없습니다'}
                </h2>
                <p className="mx-auto mt-1.5 max-w-md text-[13.5px] text-[var(--studio-text-secondary)]">
                  {query
                    ? '다른 검색어를 입력하거나 필터를 초기화해 보세요.'
                    : '빈 캔버스로 시작하거나 아래 추천 스타터를 열어 바로 편집할 수 있습니다.'}
                </p>
                {!query && (
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {STARTER_TEMPLATES.slice(0, 3).map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => void handleStartQuickTemplate(tpl.id)}
                        className={btnSecondary}
                      >
                        <span>{tpl.koName}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((rec) => {
                  const entry = getEntryArtboard(rec.data);
                  const screens = Object.keys(rec.data.artboards).length;
                  const blocks = countBlocks(rec.data);
                  const isActive = rec.id === activeProjectId;
                  const pal = rec.data.designSystem.palette;
                  const isRenaming = renamingId === rec.id;

                  return (
                    <article
                      key={rec.id}
                      className={`group flex flex-col overflow-hidden rounded-[12px] border bg-[var(--studio-surface)] transition-colors ${
                        isActive
                          ? 'border-[var(--studio-accent)]/70'
                          : 'border-[var(--studio-border)] hover:border-[var(--studio-border-strong)]'
                      }`}
                    >
                      <Link
                        to={`/studio/${rec.id}`}
                        className="relative block border-b border-[var(--studio-border)] bg-[var(--studio-canvas)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--studio-accent)]"
                      >
                        {entry ? (
                          <ArtboardThumbnail
                            artboard={entry}
                            designSystem={rec.data.designSystem}
                            aspect={0.62}
                          />
                        ) : (
                          <div className="aspect-[16/10] bg-[var(--studio-surface-subtle)]" />
                        )}
                        {isActive && (
                          <span className="absolute top-2.5 left-2.5 rounded-full bg-[var(--studio-accent)] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            최근 열림
                          </span>
                        )}
                      </Link>

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            {isRenaming ? (
                              <form
                                className="flex flex-1 items-center gap-1"
                                onSubmit={(e) => {
                                  e.preventDefault();
                                  void commitRename();
                                }}
                              >
                                <input
                                  ref={(el) => {
                                    if (el && document.activeElement !== el) el.focus();
                                  }}
                                  value={renameDraft}
                                  onChange={(e) => setRenameDraft(e.target.value)}
                                  onBlur={() => void commitRename()}
                                  aria-label="새 프로젝트 이름"
                                  className="h-7 flex-1 rounded border border-[var(--studio-accent)] bg-[var(--studio-elevated)] px-2 text-[13.5px] font-semibold focus:outline-none"
                                />
                                <button type="submit" aria-label="이름 저장" className={iconButton}>
                                  <Check className="h-3.5 w-3.5 text-[var(--studio-socket)]" />
                                </button>
                              </form>
                            ) : (
                              <Link
                                to={`/studio/${rec.id}`}
                                className="truncate text-[15.5px] font-bold tracking-[-0.015em] text-[var(--studio-text)] hover:text-[var(--studio-accent)]"
                              >
                                {rec.name}
                              </Link>
                            )}

                            <div
                              className="flex shrink-0 items-center gap-1 pt-0.5"
                              title="적용 팔레트"
                            >
                              {[pal.background, pal.surface, pal.accent, pal.textPrimary].map(
                                (hex, idx) => (
                                  <span
                                    key={idx}
                                    className="h-3 w-3 rounded-full border border-black/20"
                                    style={{ background: hex }}
                                  />
                                ),
                              )}
                            </div>
                          </div>

                          <p className="mt-1 line-clamp-2 min-h-[2.5em] text-[12.5px] leading-relaxed text-[var(--studio-text-secondary)]">
                            {rec.data.description || '설명이 입력되지 않은 프로젝트입니다.'}
                          </p>

                          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--studio-text-muted)]">
                            <span>{screens}화면</span>
                            <span>{blocks}블록</span>
                            <span>
                              {TECH_STACK_LABELS[rec.data.techStack] ?? rec.data.techStack}
                            </span>
                            <span>{formatRelativeTime(rec.updatedAt)}</span>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-1 border-t border-[var(--studio-border)] pt-3">
                          <Link
                            to={`/studio/${rec.id}`}
                            className="inline-flex h-8 items-center rounded-[6px] bg-[var(--studio-elevated)] px-3 text-[12.5px] font-semibold text-[var(--studio-text)] transition-colors hover:bg-[var(--studio-accent)] hover:text-white"
                          >
                            스튜디오 열기
                          </Link>

                          <div className="flex items-center gap-0.5">
                            <button
                              type="button"
                              onClick={() => startRename(rec)}
                              title="이름 변경"
                              aria-label={`${rec.name} 이름 변경`}
                              className={iconButton}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDuplicate(rec)}
                              title="복제"
                              aria-label={`${rec.name} 복제`}
                              className={iconButton}
                            >
                              <Copy className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                exportProjectJsonFile(rec.data);
                                toast.success(`"${rec.name}" 파일을 저장했습니다.`);
                              }}
                              title=".modu.json 내보내기"
                              aria-label={`${rec.name} 파일로 내보내기`}
                              className={iconButton}
                            >
                              <Download className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(rec)}
                              title="삭제"
                              aria-label={`${rec.name} 삭제`}
                              className={`${iconButton} hover:text-[var(--studio-danger)]`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="overflow-hidden rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)]">
                <div className="divide-y divide-[var(--studio-border)]">
                  {filteredProjects.map((rec) => {
                    const screens = Object.keys(rec.data.artboards).length;
                    const blocks = countBlocks(rec.data);
                    const pal = rec.data.designSystem.palette;
                    const isActive = rec.id === activeProjectId;
                    return (
                      <div
                        key={rec.id}
                        className="flex flex-col gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--studio-surface-subtle)] sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-3 w-3 shrink-0 rounded-full border border-black/20"
                              style={{ background: pal.accent }}
                            />
                            <Link
                              to={`/studio/${rec.id}`}
                              className="truncate text-[14.5px] font-bold text-[var(--studio-text)] hover:text-[var(--studio-accent)]"
                            >
                              {rec.name}
                            </Link>
                            {isActive && (
                              <span className="rounded-full bg-[var(--studio-accent-soft)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--studio-accent)]">
                                최근 열림
                              </span>
                            )}
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11.5px] text-[var(--studio-text-muted)]">
                            <span>
                              {screens}화면 · {blocks}블록
                            </span>
                            <span>
                              {TECH_STACK_LABELS[rec.data.techStack] ?? rec.data.techStack}
                            </span>
                            <span>{formatRelativeTime(rec.updatedAt)}</span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <Link to={`/studio/${rec.id}`} className={btnSmall}>
                            열기
                          </Link>
                          <button
                            type="button"
                            onClick={() => void handleDuplicate(rec)}
                            aria-label={`${rec.name} 복제`}
                            className={iconButton}
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              exportProjectJsonFile(rec.data);
                              toast.success(`"${rec.name}" 파일을 저장했습니다.`);
                            }}
                            aria-label={`${rec.name} 내보내기`}
                            className={iconButton}
                          >
                            <Download className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(rec)}
                            aria-label={`${rec.name} 삭제`}
                            className={`${iconButton} hover:text-[var(--studio-danger)]`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Saved Custom Prefabs Tab */}
        {tab === 'prefabs' && (
          <div className="mt-6">
            {customPrefabs.length === 0 ? (
              <div className="rounded-[14px] border border-dashed border-[var(--studio-border-strong)] bg-[var(--studio-surface-subtle)] p-10 text-center">
                <Bookmark className="mx-auto h-8 w-8 text-[var(--studio-text-muted)]" />
                <h2 className="mt-3 text-[16px] font-bold">저장된 프리팹이 없습니다</h2>
                <p className="mx-auto mt-1.5 max-w-md text-[13.5px] text-[var(--studio-text-secondary)]">
                  스튜디오 캔버스에서 여러 블록을 선택해 우클릭 → ‘라이브러리 컴포넌트로 저장’을
                  누르면 이곳에 쌓여 다른 프로젝트에서도 재사용할 수 있습니다.
                </p>
                <div className="mt-5">
                  <Link to="/studio" className={btnPrimary}>
                    스튜디오에서 만들기
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {customPrefabs.map((prefab) => (
                  <div
                    key={prefab.id}
                    className="flex flex-col justify-between rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[15px] font-bold text-[var(--studio-text)]">
                          {prefab.name}
                        </h3>
                        <span className="rounded bg-[var(--studio-component-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--studio-component)]">
                          {Object.keys(prefab.nodes).length}블록
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12.5px] text-[var(--studio-text-secondary)]">
                        {prefab.description || '사용자 저장 컴포넌트 프리팹'}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[var(--studio-border)] pt-3 text-[11.5px] text-[var(--studio-text-muted)]">
                      <span className="font-mono">
                        {Math.round(prefab.bounds.width)}×{Math.round(prefab.bounds.height)}px ·{' '}
                        {formatRelativeTime(prefab.createdAt)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          void deletePrefab(prefab.id);
                          toast.success(`"${prefab.name}" 프리팹을 삭제했습니다.`);
                        }}
                        aria-label={`${prefab.name} 프리팹 삭제`}
                        className={`${iconButton} hover:text-[var(--studio-danger)]`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <SiteDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="프로젝트 삭제"
        description={
          deleteTarget
            ? `"${deleteTarget.name}" 프로젝트를 로컬 저장소에서 영구 삭제합니다. 필요하다면 먼저 .modu.json 파일로 백업하세요.`
            : undefined
        }
        size="md"
        footer={
          <>
            <button type="button" onClick={() => setDeleteTarget(null)} className={btnSecondary}>
              취소
            </button>
            <button
              type="button"
              onClick={() => void confirmDelete()}
              className="inline-flex h-10 items-center justify-center rounded-[8px] bg-[var(--studio-danger)] px-4 text-[14px] font-semibold text-white transition-colors hover:brightness-110"
            >
              삭제하기
            </button>
          </>
        }
      >
        <p className="text-[13.5px] text-[var(--studio-text-secondary)]">
          삭제한 프로젝트는 되돌릴 수 없습니다.
        </p>
      </SiteDialog>
    </div>
  );
}
