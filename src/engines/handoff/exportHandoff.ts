import { strToU8, zipSync } from 'fflate';
import {
  buildAgentSkillMd,
  buildAuditReportMd,
  buildPackageReadmeMd,
  buildRoutesAndFlowsMd,
} from '@/engines/codegen/agentSkillBundle';
import { generateStarterAppFiles } from '@/engines/codegen/reactExporter';
import { migrateProject } from '@/engines/persistence/migrations';
import { exportProjectJsonSchema, studioProjectSchema } from '@/types/schema';
import type { StudioProject } from '@/types/studio';

export async function copyPromptText(text: string): Promise<void> {
  await navigator.clipboard.writeText(text);
}

export async function copyPngBlobToClipboard(blob: Blob): Promise<void> {
  if (typeof ClipboardItem === 'undefined' || !navigator.clipboard?.write) {
    throw new Error(
      '이 브라우저는 클립보드 이미지 직접 복사를 지원하지 않습니다. PNG 다운로드를 이용해 주세요.',
    );
  }
  const item = new ClipboardItem({ 'image/png': blob });
  await navigator.clipboard.write([item]);
}

export function triggerFileDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export interface AiPackageFiles {
  promptMd: string;
  designMd: string;
  project: StudioProject;
  somBlob?: Blob;
  cleanBlob?: Blob;
  specSheetBlob?: Blob;
  slices?: Array<{ filename: string; blob: Blob }>;
}

/**
 * Ultra-fast zero-dependency ZIP bundle creation using fflate.
 */
export async function buildAiPackageZipBytes(files: AiPackageFiles): Promise<Uint8Array> {
  const starterFiles = generateStarterAppFiles(files.project);
  const entries: Record<string, Uint8Array> = {
    'README.md': strToU8(buildPackageReadmeMd(files.project)),
    'PROMPT.md': strToU8(files.promptMd),
    'DESIGN.md': strToU8(files.designMd),
    'ROUTES_AND_FLOWS.md': strToU8(buildRoutesAndFlowsMd(files.project)),
    'design-audit-report.md': strToU8(buildAuditReportMd(files.project)),
    '.agent/skills/implement-modu-app/SKILL.md': strToU8(buildAgentSkillMd(files.project)),
    'layout-ir.json': strToU8(JSON.stringify(files.project, null, 2)),
    'schema.json': strToU8(JSON.stringify(exportProjectJsonSchema(), null, 2)),
  };

  for (const sf of starterFiles) {
    entries[sf.path] = strToU8(sf.content);
  }

  if (files.somBlob) {
    entries['01-blueprint-som.png'] = new Uint8Array(await files.somBlob.arrayBuffer());
  }
  if (files.cleanBlob) {
    entries['02-preview-clean.png'] = new Uint8Array(await files.cleanBlob.arrayBuffer());
  }
  if (files.specSheetBlob) {
    entries['03-spec-sheet.png'] = new Uint8Array(await files.specSheetBlob.arrayBuffer());
  }
  if (files.slices && files.slices.length > 0) {
    for (const s of files.slices) {
      entries[`slices/${s.filename}`] = new Uint8Array(await s.blob.arrayBuffer());
    }
  }

  return zipSync(entries, { level: 6 });
}

export async function buildAiPackageZipBlob(files: AiPackageFiles): Promise<Blob> {
  const zipped = await buildAiPackageZipBytes(files);
  const copy = new Uint8Array(zipped.byteLength);
  copy.set(zipped);
  return new Blob([copy.buffer], { type: 'application/zip' });
}

interface DirectoryPickerWindow extends Window {
  showDirectoryPicker?: (opts?: {
    mode?: 'read' | 'readwrite';
  }) => Promise<FileSystemDirectoryHandle>;
}

/**
 * Directly writes PROMPT.md, DESIGN.md, ROUTES_AND_FLOWS.md, Agent Skill, starter-app/*, and PNGs
 * into a user-selected local project folder (Chrome/Edge File System Access API).
 */
export async function saveAiPackageToLocalFolder(files: AiPackageFiles): Promise<string> {
  const win = window as DirectoryPickerWindow;
  if (!win.showDirectoryPicker) {
    throw new Error(
      '이 브라우저는 로컬 폴더 직접 저장(File System Access API)을 지원하지 않습니다. ZIP 다운로드를 사용해 주세요.',
    );
  }

  const dirHandle = await win.showDirectoryPicker({ mode: 'readwrite' });

  const writeNestedFile = async (relPath: string, data: Blob | string) => {
    const parts = relPath.split('/').filter(Boolean);
    const filename = parts.pop();
    if (!filename) return;
    let curr = dirHandle;
    for (const seg of parts) {
      curr = await curr.getDirectoryHandle(seg, { create: true });
    }
    const fileHandle = await curr.getFileHandle(filename, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(data);
    await writable.close();
  };

  await writeNestedFile('README.md', buildPackageReadmeMd(files.project));
  await writeNestedFile('PROMPT.md', files.promptMd);
  await writeNestedFile('DESIGN.md', files.designMd);
  await writeNestedFile('ROUTES_AND_FLOWS.md', buildRoutesAndFlowsMd(files.project));
  await writeNestedFile('design-audit-report.md', buildAuditReportMd(files.project));
  await writeNestedFile(
    '.agent/skills/implement-modu-app/SKILL.md',
    buildAgentSkillMd(files.project),
  );
  await writeNestedFile('layout-ir.json', JSON.stringify(files.project, null, 2));

  for (const sf of generateStarterAppFiles(files.project)) {
    await writeNestedFile(sf.path, sf.content);
  }

  if (files.somBlob) await writeNestedFile('01-blueprint-som.png', files.somBlob);
  if (files.cleanBlob) await writeNestedFile('02-preview-clean.png', files.cleanBlob);
  if (files.specSheetBlob) await writeNestedFile('03-spec-sheet.png', files.specSheetBlob);

  if (files.slices && files.slices.length > 0) {
    for (const s of files.slices) {
      await writeNestedFile(`slices/${s.filename}`, s.blob);
    }
  }

  return dirHandle.name;
}

/** File-name-safe form of a project name ("우리 카페!" → "우리-카페"), or the fallback. */
export function safeFileName(name: string, fallback: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/gi, '-')
    .replace(/^-+|-+$/g, '');
  return slug || fallback;
}

export function exportProjectJsonFile(project: StudioProject): void {
  const safeName = safeFileName(project.name, 'modu-project');
  const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
  triggerFileDownload(blob, `${safeName}.modu.json`);
}

export function parseImportedProjectJson(rawJson: string): StudioProject {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    throw new Error(
      '파일 내용을 읽을 수 없어요. Modu 프로젝트 파일(.modu.json)인지 확인해 주세요.',
    );
  }
  const migrated = migrateProject(parsed);
  if (!migrated.ok) {
    throw new Error(migrated.message);
  }
  const validated = studioProjectSchema.safeParse(migrated.project);
  if (!validated.success) {
    throw new Error(
      `유효하지 않은 Modu 프로젝트 파일입니다: ${validated.error.issues[0]?.message ?? 'Schema mismatch'}`,
    );
  }
  return validated.data as StudioProject;
}
