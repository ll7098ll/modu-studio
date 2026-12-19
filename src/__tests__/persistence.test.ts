import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const toastMock = vi.hoisted(() => ({
  error: vi.fn(),
  success: vi.fn(),
  warning: vi.fn(),
}));
vi.mock('sonner', () => ({ toast: toastMock }));

import { parseImportedProjectJson } from '@/engines/handoff/exportHandoff';
import { blobIdsReferencedBy } from '@/engines/persistence/db';
import {
  CURRENT_SCHEMA_VERSION,
  compareSchemaVersions,
  migrateProject,
  type ProjectMigration,
} from '@/engines/persistence/migrations';
import {
  describeStorageError,
  installSaveGuards,
  markSavePending,
  reportSaveFailure,
  reportSaveSuccess,
  resetSaveGuardStateForTests,
  useSaveStatus,
} from '@/engines/persistence/saveGuard';
import { STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';

/** A project in the current shape, with the optional collections present. */
function sampleProject(): Record<string, unknown> {
  const built = structuredClone(STARTER_TEMPLATES[0].build());
  return { ...built, screenFlows: built.screenFlows ?? [] } as unknown as Record<string, unknown>;
}

describe('compareSchemaVersions', () => {
  it('compares numerically, part by part', () => {
    expect(compareSchemaVersions('2.0.0', '2.0.0')).toBe(0);
    expect(compareSchemaVersions('2.10.0', '2.9.9')).toBe(1);
    expect(compareSchemaVersions('1.9', '2.0.0')).toBe(-1);
    expect(compareSchemaVersions('2', '2.0.0')).toBe(0);
  });
});

describe('migrateProject', () => {
  it('passes a current project through unchanged', () => {
    const project = sampleProject();
    const result = migrateProject(project);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.changed).toBe(false);
    expect(result.fromVersion).toBe(CURRENT_SCHEMA_VERSION);
    expect(result.project).toEqual(project);
    expect(result.project).not.toBe(project);
  });

  it('fills collections that older saves lack and reports the change', () => {
    const project = sampleProject();
    delete project.screenFlows;
    delete project.snapshots;
    const result = migrateProject(project);
    expect(result.ok && result.changed).toBe(true);
    if (!result.ok) return;
    expect(result.project.screenFlows).toEqual([]);
    expect(result.project.snapshots).toEqual([]);
    expect(project.screenFlows).toBeUndefined();
  });

  it.each([
    ['null', null],
    ['an array', []],
    ['an empty object', {}],
    ['an object without artboards', { schemaVersion: '2.0.0', name: 'x' }],
  ])('rejects %s as not a project', (_label, raw) => {
    const result = migrateProject(raw);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.reason).toBe('not-a-project');
  });

  it('refuses files from a newer schema version', () => {
    const project = { ...sampleProject(), schemaVersion: '3.1.0' };
    const result = migrateProject(project);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.reason).toBe('newer-version');
    expect(result.version).toBe('3.1.0');
    expect(result.message).toContain('3.1.0');
  });

  it('runs steps in order up to the target and leaves the input untouched', () => {
    const steps: ProjectMigration[] = [
      {
        from: '1.5.0',
        to: '2.0.0',
        description: 'rename title → name',
        migrate: (p) => {
          p.name = p.title;
          delete p.title;
          return p;
        },
      },
      {
        from: '1.0.0',
        to: '1.5.0',
        description: 'add title',
        migrate: (p) => {
          p.title = 'From 1.0';
          return p;
        },
      },
    ];
    const old: Record<string, unknown> = { ...sampleProject(), schemaVersion: '1.0.0' };
    delete old.name;
    const result = migrateProject(old, steps, '2.0.0');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.changed).toBe(true);
    expect(result.fromVersion).toBe('1.0.0');
    expect(result.project.schemaVersion).toBe('2.0.0');
    expect(result.project.name).toBe('From 1.0');
    expect('title' in result.project).toBe(false);
    expect(old.schemaVersion).toBe('1.0.0');
    expect('title' in old).toBe(false);
  });

  it('reports a gap in the migration chain', () => {
    const steps: ProjectMigration[] = [
      { from: '1.5.0', to: '2.0.0', description: 'later step only', migrate: (p) => p },
    ];
    const result = migrateProject({ ...sampleProject(), schemaVersion: '1.0.0' }, steps, '2.0.0');
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.reason).toBe('no-migration-path');
  });
});

describe('parseImportedProjectJson', () => {
  it('reads an exported project file', () => {
    const project = sampleProject();
    const parsed = parseImportedProjectJson(JSON.stringify(project));
    expect(parsed.id).toBe(project.id);
    expect(parsed.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
  });

  it('accepts an older save that lacks screen flows', () => {
    const project = sampleProject();
    delete project.screenFlows;
    expect(parseImportedProjectJson(JSON.stringify(project)).screenFlows).toEqual([]);
  });

  it('explains broken JSON in plain words', () => {
    expect(() => parseImportedProjectJson('{not json')).toThrow('파일 내용을 읽을 수 없어요');
  });

  it('explains a file from a newer version', () => {
    const project = { ...sampleProject(), schemaVersion: '9.0.0' };
    expect(() => parseImportedProjectJson(JSON.stringify(project))).toThrow('더 새 버전(9.0.0)');
  });
});

describe('save guard', () => {
  beforeEach(() => {
    resetSaveGuardStateForTests();
    toastMock.error.mockClear();
    toastMock.success.mockClear();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('tells a full disk apart from a blocked store', () => {
    const quota = new DOMException('full', 'QuotaExceededError');
    expect(describeStorageError(quota).title).toContain('저장 공간이 가득');
    const wrapped = Object.assign(new Error('Dexie'), { name: 'AbortError', inner: quota });
    expect(describeStorageError(wrapped).title).toContain('저장 공간이 가득');
    expect(describeStorageError(new Error('MissingAPIError')).title).toContain(
      '이 브라우저에 저장하지 못했어요',
    );
  });

  it('shows a failure once, then confirms recovery once', () => {
    reportSaveFailure(new Error('a'));
    reportSaveFailure(new Error('b'));
    expect(toastMock.error).toHaveBeenCalledTimes(1);

    reportSaveSuccess();
    reportSaveSuccess();
    expect(toastMock.success).toHaveBeenCalledTimes(1);

    reportSaveFailure(new Error('c'));
    expect(toastMock.error).toHaveBeenCalledTimes(2);
  });

  it('flushes pending saves when the page is hidden or closed', () => {
    const flush = vi.fn(async () => {});
    const cleanup = installSaveGuards(flush);

    window.dispatchEvent(new Event('pagehide'));
    expect(flush).toHaveBeenCalledTimes(1);

    const visibility = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden');
    document.dispatchEvent(new Event('visibilitychange'));
    expect(flush).toHaveBeenCalledTimes(2);

    visibility.mockReturnValue('visible');
    document.dispatchEvent(new Event('visibilitychange'));
    expect(flush).toHaveBeenCalledTimes(2);

    expect(installSaveGuards(flush)).toBeTypeOf('function');
    cleanup();
    window.dispatchEvent(new Event('pagehide'));
    expect(flush).toHaveBeenCalledTimes(2);
  });
});

describe('save status indicator state', () => {
  beforeEach(() => {
    resetSaveGuardStateForTests();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('moves pending → saved → failed → saved', () => {
    expect(useSaveStatus.getState().state).toBe('idle');
    markSavePending();
    expect(useSaveStatus.getState().state).toBe('pending');
    reportSaveSuccess();
    expect(useSaveStatus.getState().state).toBe('saved');
    expect(useSaveStatus.getState().savedAt).toBeTypeOf('number');
    reportSaveFailure(new Error('x'));
    expect(useSaveStatus.getState().state).toBe('failed');
    reportSaveFailure(new Error('y'));
    expect(useSaveStatus.getState().state).toBe('failed');
    reportSaveSuccess();
    expect(useSaveStatus.getState().state).toBe('saved');
  });
});

describe('blobIdsReferencedBy', () => {
  it('collects snapshot, slice and reference-overlay images', () => {
    const project = sampleProject();
    const abId = Object.keys(project.artboards as object)[0];
    const artboards = project.artboards as Record<string, { referenceOverlays: unknown[] }>;
    artboards[abId].referenceOverlays = [{ blobId: 'ref-1' }, { blobId: '' }];
    project.snapshots = [
      { blobId: 'snap-1', sliceBlobIds: ['slice-1', 'slice-2'] },
      { blobId: 'snap-2' },
    ];
    expect(blobIdsReferencedBy(project).sort()).toEqual(
      ['ref-1', 'slice-1', 'slice-2', 'snap-1', 'snap-2'].sort(),
    );
  });

  it('tolerates malformed records', () => {
    expect(blobIdsReferencedBy(null)).toEqual([]);
    expect(blobIdsReferencedBy({ snapshots: 'x', artboards: { a: null } })).toEqual([]);
  });
});
