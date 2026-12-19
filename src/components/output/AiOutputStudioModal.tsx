import {
  Camera,
  Check,
  Code2,
  Copy,
  Download,
  FileCode,
  FileJson,
  FolderOutput,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  Scissors,
  Share,
  Upload,
} from 'lucide-react';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  Badge,
  Button,
  Chip,
  IconButton,
  MODAL_BACKDROP_CLASS,
  MODAL_CARD_CLASS,
  ModalHeader,
} from '@/components/ui';
import {
  buildCompositeSpecSheetPng,
  type CaptureResultBundle,
  captureArtboardPng,
  computeSmartSliceBoundaries,
} from '@/engines/capture-engine/capture';
import {
  buildAgentSkillMd,
  buildAuditReportMd,
  buildRoutesAndFlowsMd,
} from '@/engines/codegen/agentSkillBundle';
import { generateStarterAppFiles } from '@/engines/codegen/reactExporter';
import {
  buildAiPackageZipBlob,
  copyPngBlobToClipboard,
  copyPromptText,
  exportProjectJsonFile,
  parseImportedProjectJson,
  safeFileName,
  saveAiPackageToLocalFolder,
  triggerFileDownload,
} from '@/engines/handoff/exportHandoff';
import { compileStudioPrompt } from '@/engines/prompt-compiler/compiler';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { PromptLanguage, PromptTarget, PromptVerbosity } from '@/types/studio';

interface AiOutputStudioModalProps {
  open: boolean;
  onClose: () => void;
  artboardElRef: React.RefObject<HTMLDivElement | null>;
  setCaptureMode: (mode: 'none' | 'som' | 'clean') => void;
}

const TARGET_TABS: Array<{ id: PromptTarget; label: string; desc: string }> = [
  { id: 'coding-agent', label: 'Coding Agent', desc: 'Antigravity / Claude Code / Cursor' },
  { id: 'stitch-design-md', label: 'DESIGN.md', desc: 'Google Stitch 표준' },
  { id: 'v0-lovable', label: 'v0 / Lovable', desc: 'AI UI 생성기 최적화' },
  { id: 'compact-chat', label: 'Compact Chat', desc: '초압축 채팅용' },
  { id: 'json-ir', label: 'JSON IR', desc: '기계 판독 스키마' },
];

const MARK_REGEX = /(\[(?:B|G|P)-\d+(?:\.[a-z0-9:]+)*\])/g;

export function AiOutputStudioModal({
  open,
  onClose,
  artboardElRef,
  setCaptureMode,
}: AiOutputStudioModalProps) {
  const project = useStudioStore((s) => s.project);
  const artboard = project.artboards[project.activeArtboardId];

  const promptTarget = useCanvasSessionStore((s) => s.promptTarget);
  const promptLanguage = useCanvasSessionStore((s) => s.promptLanguage);
  const promptVerbosity = useCanvasSessionStore((s) => s.promptVerbosity);
  const setPromptTarget = useCanvasSessionStore((s) => s.setPromptTarget);
  const setPromptLanguage = useCanvasSessionStore((s) => s.setPromptLanguage);
  const setPromptVerbosity = useCanvasSessionStore((s) => s.setPromptVerbosity);
  const focusNodeByMarkId = useCanvasSessionStore((s) => s.focusNodeByMarkId);

  const [captureScale, setCaptureScale] = useState<1 | 2>(1);
  const [enableSlicing, setEnableSlicing] = useState(true);
  const [previewTab, setPreviewTab] = useState<'som' | 'clean' | 'spec'>('som');
  const [rightViewMode, setRightViewMode] = useState<'prompt' | 'code'>('prompt');
  const [selectedCodePath, setSelectedCodePath] = useState<string>('starter-app/src/App.tsx');
  const [capturing, setCapturing] = useState(false);
  const [somCapture, setSomCapture] = useState<CaptureResultBundle | null>(null);
  const [cleanCapture, setCleanCapture] = useState<CaptureResultBundle | null>(null);
  const [specSheet, setSpecSheet] = useState<{ blob: Blob; dataUrl: string } | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedImg, setCopiedImg] = useState(false);

  const generatedFiles = useMemo(() => {
    const starter = generateStarterAppFiles(project);
    return [
      ...starter,
      {
        path: 'ROUTES_AND_FLOWS.md',
        language: 'md' as const,
        content: buildRoutesAndFlowsMd(project),
      },
      {
        path: 'design-audit-report.md',
        language: 'md' as const,
        content: buildAuditReportMd(project),
      },
      {
        path: '.agent/skills/implement-modu-app/SKILL.md',
        language: 'md' as const,
        content: buildAgentSkillMd(project),
      },
    ];
  }, [project]);

  const activeCodeFile =
    generatedFiles.find((f) => f.path === selectedCodePath) ?? generatedFiles[0];

  const plannedSlices = useMemo(
    () => (artboard && enableSlicing ? computeSmartSliceBoundaries(artboard, 1600) : undefined),
    [artboard, enableSlicing],
  );

  const compiled = useMemo(
    () =>
      compileStudioPrompt(project, {
        target: promptTarget,
        language: promptLanguage,
        verbosity: promptVerbosity,
        slices: plannedSlices,
      }),
    [project, promptTarget, promptLanguage, promptVerbosity, plannedSlices],
  );

  const runFullCapture = async () => {
    const el = artboardElRef.current;
    if (!el || !artboard) return;
    setCapturing(true);

    const prevSoM = useCanvasSessionStore.getState().showSoMOverlay;
    try {
      if (!prevSoM) useCanvasSessionStore.getState().toggleSoMOverlay();
      setCaptureMode('som');
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

      const somRes = await captureArtboardPng(el, artboard, {
        scale: captureScale,
        enableSmartSlicing: enableSlicing,
      });
      setSomCapture(somRes);

      setCaptureMode('clean');
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const cleanRes = await captureArtboardPng(el, artboard, {
        scale: captureScale,
        enableSmartSlicing: false,
      });
      setCleanCapture(cleanRes);

      const spec = await buildCompositeSpecSheetPng(somRes.dataUrl, project);
      setSpecSheet(spec);
    } catch (err) {
      toast.error(`캡처 생성 중 오류가 발생했습니다: ${String(err)}`);
    } finally {
      setCaptureMode('none');
      if (!prevSoM) useCanvasSessionStore.getState().toggleSoMOverlay();
      setCapturing(false);
    }
  };

  useEffect(() => {
    if (open) {
      void runFullCapture();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, captureScale, enableSlicing]);

  if (!open || !artboard) return null;

  const activePreviewUrl =
    previewTab === 'clean'
      ? cleanCapture?.dataUrl
      : previewTab === 'spec'
        ? specSheet?.dataUrl
        : somCapture?.dataUrl;

  const activeBlob =
    previewTab === 'clean'
      ? cleanCapture?.blob
      : previewTab === 'spec'
        ? specSheet?.blob
        : somCapture?.blob;

  const handleCopyImage = async (blobOverride?: Blob) => {
    const targetBlob = blobOverride ?? activeBlob ?? somCapture?.blob;
    if (!targetBlob) {
      toast.error('먼저 캡처를 생성해 주세요.');
      return;
    }
    try {
      await copyPngBlobToClipboard(targetBlob);
      setCopiedImg(true);
      toast.success('PNG 블루프린트를 클립보드에 복사했습니다. AI 채팅창에 Ctrl+V 하세요.');
      window.setTimeout(() => setCopiedImg(false), 2000);
    } catch (err) {
      toast.error(String(err));
    }
  };

  const handleCopyPrompt = async () => {
    try {
      await copyPromptText(compiled.content);
    } catch {
      toast.error('클립보드에 복사하지 못했어요. 브라우저의 클립보드 권한을 확인해 주세요.');
      return;
    }
    setCopiedPrompt(true);
    toast.success('① 스펙 프롬프트를 복사했습니다. 이어서 이미지도 복사하세요.', {
      action: somCapture?.blob
        ? {
            label: '② 이미지 복사',
            onClick: () => void handleCopyImage(somCapture.blob),
          }
        : undefined,
    });
    window.setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleDownloadZip = async () => {
    try {
      const zipBlob = await buildAiPackageZipBlob({
        promptMd: compiled.content,
        designMd: compiled.designMd,
        project,
        somBlob: somCapture?.blob,
        cleanBlob: cleanCapture?.blob,
        specSheetBlob: specSheet?.blob,
        slices: somCapture?.slices.map((s) => ({ filename: s.manifest.filename, blob: s.blob })),
      });
      const safeName = safeFileName(project.name, 'modu-spec');
      triggerFileDownload(zipBlob, `${safeName}-modu-spec-pack.zip`);
      toast.success('Modu AI 스펙 패키지 ZIP을 다운로드했습니다.');
    } catch (err) {
      console.error('[modu] ZIP 만들기 실패', err);
      toast.error('ZIP 파일을 만들지 못했어요. 잠시 후 다시 시도해 주세요.');
    }
  };

  const handleSaveLocalFolder = async () => {
    try {
      const folderName = await saveAiPackageToLocalFolder({
        promptMd: compiled.content,
        designMd: compiled.designMd,
        project,
        somBlob: somCapture?.blob,
        cleanBlob: cleanCapture?.blob,
        specSheetBlob: specSheet?.blob,
        slices: somCapture?.slices.map((s) => ({ filename: s.manifest.filename, blob: s.blob })),
      });
      toast.success(`"${folderName}" 폴더에 PROMPT.md, DESIGN.md, PNG 블루프린트를 저장했습니다.`);
    } catch (err) {
      if ((err as DOMException)?.name !== 'AbortError') {
        toast.error(String(err));
      }
    }
  };

  const handleImportJson = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.modu.json,.forma.json,.blockspec.json';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const imported = parseImportedProjectJson(text);
        // Same path as the other import buttons: a file whose id matches a
        // saved project gets a new id instead of overwriting that project.
        await useStudioStore.getState().importProject(imported);
        useCanvasSessionStore.getState().selectOnly(null);
        toast.success(`"${imported.name}" 프로젝트를 불러왔습니다.`);
        onClose();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : '프로젝트 파일을 불러오지 못했어요.');
      }
    };
    input.click();
  };

  return (
    <div onClick={onClose} className={`${MODAL_BACKDROP_CLASS} z-50 items-center`}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="내보내기 — AI 스펙 · 캡처 · 코드"
        onClick={(e) => e.stopPropagation()}
        className={`${MODAL_CARD_CLASS} flex h-[90vh] w-full max-w-[1380px] flex-col`}
      >
        <ModalHeader
          icon={<Share className="h-[18px] w-[18px]" />}
          title="내보내기"
          description="AI에게 줄 설명서, 화면 캡처, 바로 실행되는 코드를 꺼냅니다."
          badge={
            <Badge tone="neutral">
              레이어 {compiled.blockCount}개 · 약 {compiled.estimatedTokens.toLocaleString()} 토큰
            </Badge>
          }
          actions={
            <>
              <Button size="sm" onClick={() => exportProjectJsonFile(project)}>
                <FileJson className="h-4 w-4" /> 파일로 저장
              </Button>
              <Button size="sm" onClick={handleImportJson}>
                <Upload className="h-4 w-4" /> 불러오기
              </Button>
            </>
          }
          onClose={onClose}
        />

        {/* Main 2-Column Body */}
        <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12">
          {/* LEFT: Visual Capture Preview & Smart Slices */}
          <div className="flex min-h-0 flex-col border-b lg:border-b-0 lg:border-r border-[var(--studio-border)] lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--studio-border)] px-4 py-2.5 text-ui-sm">
              <div className="flex gap-1.5">
                {(
                  [
                    ['som', 'SoM 블루프린트'],
                    ['clean', 'Clean 시각'],
                    ['spec', 'Spec 시트'],
                  ] as const
                ).map(([id, lbl]) => (
                  <Chip key={id} selected={previewTab === id} onClick={() => setPreviewTab(id)}>
                    {lbl}
                  </Chip>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <Button
                  size="sm"
                  className="px-2.5 tabular-nums"
                  onClick={() => setCaptureScale((s) => (s === 1 ? 2 : 1))}
                  title="1x는 AI 토큰을 아끼고, 2x는 발표용 고해상도입니다."
                >
                  {captureScale === 1 ? '1x AI용' : '2x 고해상도'}
                </Button>
                <Button
                  size="sm"
                  className="px-2.5"
                  active={enableSlicing}
                  aria-pressed={enableSlicing}
                  onClick={() => setEnableSlicing((v) => !v)}
                >
                  <Scissors className="h-4 w-4" /> 슬라이싱
                </Button>
                <IconButton
                  size="sm"
                  variant="outline"
                  label="다시 캡처"
                  onClick={() => void runFullCapture()}
                  disabled={capturing}
                >
                  <RefreshCw className={`h-4 w-4 ${capturing ? 'animate-spin' : ''}`} />
                </IconButton>
              </div>
            </div>

            <div className="relative flex-1 overflow-auto bg-[var(--studio-canvas)] p-4">
              {capturing ? (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-ui-sm text-[var(--studio-text-secondary)]">
                  <Loader2 className="h-7 w-7 animate-spin text-[var(--studio-accent)]" />
                  <span>Clean · SoM · Spec 시트를 합성하는 중...</span>
                </div>
              ) : activePreviewUrl ? (
                <div className="space-y-3">
                  <img
                    src={activePreviewUrl}
                    alt="Captured UI Blueprint"
                    className="w-full rounded-[6px] border border-[var(--studio-border)] shadow-lg"
                  />
                  {somCapture && somCapture.slices.length > 1 && previewTab === 'som' && (
                    <div className="space-y-1.5 rounded-[8px] border border-[var(--studio-accent)]/35 bg-[var(--studio-accent-soft)] p-2.5">
                      <div className="text-ui-sm font-semibold text-[var(--studio-accent)]">
                        장문 페이지 자동 슬라이싱 ({somCapture.slices.length}장)
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {somCapture.slices.map((s) => (
                          <div key={s.manifest.filename} className="space-y-1">
                            <img
                              src={s.dataUrl}
                              alt={s.manifest.filename}
                              className="rounded-[6px] border border-[var(--studio-border)]"
                            />
                            <div className="truncate font-mono text-ui-xs text-[var(--studio-text-secondary)]">
                              {s.manifest.filename}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-ui-sm text-[var(--studio-text-muted)]">
                  캡처 미리보기가 여기에 표시됩니다.
                </div>
              )}
            </div>

            {activeBlob && (
              <div className="flex items-center justify-between border-t border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-4 py-3 text-ui-sm">
                <span className="font-mono text-ui-xs text-[var(--studio-text-muted)]">
                  {somCapture ? `${somCapture.width} × ${somCapture.height}px` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => triggerFileDownload(activeBlob, `modu-${previewTab}.png`)}
                  className="flex items-center gap-1 font-medium text-[var(--studio-accent)] hover:underline"
                >
                  <Download className="h-4 w-4" /> PNG 단독 저장
                </button>
              </div>
            )}
          </div>

          {/* RIGHT: 5-Target Prompt Compiler & Live Runnable Code Preview */}
          <div className="flex min-h-0 flex-col lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--studio-border)] px-4 py-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {TARGET_TABS.map((t) => (
                  <Chip
                    key={t.id}
                    selected={rightViewMode === 'prompt' && promptTarget === t.id}
                    onClick={() => {
                      setRightViewMode('prompt');
                      setPromptTarget(t.id);
                    }}
                    title={t.desc}
                  >
                    {t.label}
                  </Chip>
                ))}
                <Chip
                  data-output-code-tab="true"
                  selected={rightViewMode === 'code'}
                  onClick={() => setRightViewMode('code')}
                  title="React 19 + Tailwind v4 스타터 코드 및 Agent Skill 파일 미리보기"
                  className="flex items-center gap-1.5"
                >
                  <Code2 className="h-4 w-4" />
                  실행 코드 · 스킬 {generatedFiles.length}
                </Chip>
              </div>
              {rightViewMode === 'prompt' && (
                <div className="flex items-center gap-1.5 text-ui-sm">
                  <select
                    value={promptLanguage}
                    onChange={(e) => setPromptLanguage(e.target.value as PromptLanguage)}
                    className="h-8 rounded-[8px] border border-transparent bg-[var(--studio-elevated)] px-2 text-ui-sm text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:outline-none"
                  >
                    <option value="ko">한국어 스펙</option>
                    <option value="en">English Spec</option>
                  </select>
                  <select
                    value={promptVerbosity}
                    onChange={(e) => setPromptVerbosity(e.target.value as PromptVerbosity)}
                    className="h-8 rounded-[8px] border border-transparent bg-[var(--studio-elevated)] px-2 text-ui-sm text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:outline-none"
                  >
                    <option value="concise">간결 (Concise)</option>
                    <option value="standard">표준 (Standard)</option>
                    <option value="detailed">상세 (Detailed)</option>
                  </select>
                </div>
              )}
            </div>

            {rightViewMode === 'code' ? (
              <div className="grid min-h-0 flex-1 grid-cols-12 overflow-hidden">
                {/* File Tree Sidebar */}
                <div className="col-span-4 flex flex-col overflow-y-auto border-r border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2 text-ui-sm">
                  <div className="mb-1.5 px-1.5 text-ui-xs font-semibold text-[var(--studio-text-muted)]">
                    패키지 포함 파일 ({generatedFiles.length})
                  </div>
                  <div className="space-y-0.5">
                    {generatedFiles.map((file) => {
                      const active = activeCodeFile?.path === file.path;
                      const shortName = file.path.replace(/^starter-app\//, '');
                      return (
                        <button
                          key={file.path}
                          type="button"
                          onClick={() => setSelectedCodePath(file.path)}
                          className={`flex w-full items-center gap-1.5 rounded-[8px] px-2 py-1.5 text-left font-mono text-ui-xs transition ${
                            active
                              ? 'bg-[var(--studio-accent-soft)] font-semibold text-[var(--studio-accent-text)]'
                              : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
                          }`}
                        >
                          <FileCode className="h-3.5 w-3.5 shrink-0 opacity-75" />
                          <span className="truncate">{shortName}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                {/* Code Content Pane */}
                <div className="col-span-8 flex min-h-0 flex-col bg-[var(--studio-canvas)]">
                  <div className="flex items-center justify-between border-b border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-3 py-1.5 text-ui-sm">
                    <span className="truncate font-mono font-semibold text-[var(--studio-text)]">
                      {activeCodeFile?.path}
                    </span>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!activeCodeFile) return;
                        try {
                          await copyPromptText(activeCodeFile.content);
                          toast.success(`"${activeCodeFile.path}" 코드를 복사했습니다.`);
                        } catch {
                          toast.error('클립보드에 복사하지 못했어요.');
                        }
                      }}
                      className="flex shrink-0 items-center gap-1 rounded-[6px] bg-[var(--studio-elevated)] px-2 py-0.5 text-ui-xs font-semibold text-[var(--studio-text)] hover:bg-[var(--studio-hover)]"
                    >
                      <Copy className="h-3.5 w-3.5" /> 파일 복사
                    </button>
                  </div>
                  <div className="flex-1 overflow-auto p-3.5 font-mono text-ui-sm leading-relaxed text-[var(--studio-text)]">
                    <pre className="whitespace-pre-wrap break-words">{activeCodeFile?.content}</pre>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="border-b border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-3 py-1 text-ui-xs text-[var(--studio-text-muted)]">
                  스펙 본문의{' '}
                  <span className="font-mono font-semibold text-[var(--studio-accent)]">
                    [B-01]
                  </span>{' '}
                  마커를 클릭하면 캔버스의 해당 레이어로 즉시 이동합니다.
                </div>

                <div className="flex-1 overflow-auto bg-[var(--studio-canvas)] p-4 font-mono text-ui-sm leading-relaxed text-[var(--studio-text)]">
                  <pre className="whitespace-pre-wrap break-words">
                    {compiled.content.split(/(```text[\s\S]*?```)/g).map((chunk, cIdx) => {
                      if (chunk.startsWith('```text')) {
                        return (
                          <span key={cIdx} className="text-[var(--studio-accent)]">
                            {chunk}
                          </span>
                        );
                      }
                      return (
                        <Fragment key={cIdx}>
                          {chunk.split(MARK_REGEX).map((part, idx) => {
                            if (MARK_REGEX.test(part)) {
                              const cleanMark = part.slice(1, -1);
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => {
                                    focusNodeByMarkId(project, cleanMark);
                                    onClose();
                                  }}
                                  className="mx-0.5 inline-block rounded-[5px] bg-[var(--studio-accent-soft)] px-1 font-bold text-[var(--studio-accent-text)] hover:bg-[var(--studio-accent)] hover:text-white"
                                >
                                  {part}
                                </button>
                              );
                            }
                            return <Fragment key={idx}>{part}</Fragment>;
                          })}
                        </Fragment>
                      );
                    })}
                  </pre>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Bottom Zero-Friction AI Handoff Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-4 py-3">
          <div className="flex items-center gap-2 text-ui-sm text-[var(--studio-text-secondary)]">
            <Camera className="h-4 w-4 text-[var(--studio-accent)]" />
            <span>
              AI에 넘기는 순서: <strong className="text-[var(--studio-text)]">① 스펙 복사</strong> →
              AI 붙여넣기 → <strong className="text-[var(--studio-text)]">② 이미지 복사</strong> →
              붙여넣기
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={() => void handleDownloadZip()}
              disabled={capturing}
              title="코드와 스킬 파일까지 한 번에 받기"
            >
              <Download className="h-4 w-4" /> 전체 ZIP
            </Button>
            <Button
              onClick={() => void handleSaveLocalFolder()}
              disabled={capturing}
              title="Chrome/Edge에서 로컬 프로젝트 폴더(docs/ui-spec 등)에 직접 저장"
            >
              <FolderOutput className="h-4 w-4" /> 폴더에 저장
            </Button>
            <Button
              variant="soft"
              onClick={() => void handleCopyImage()}
              disabled={capturing || !activeBlob}
            >
              {copiedImg ? <Check className="h-4 w-4" /> : <ImageIcon className="h-4 w-4" />}②
              이미지 복사
            </Button>
            <Button variant="primary" onClick={handleCopyPrompt}>
              {copiedPrompt ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}① 스펙
              복사
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
