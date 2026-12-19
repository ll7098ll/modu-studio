import type { StudioProject } from '@/types/studio';

/**
 * Project document versioning.
 *
 * Every stored or imported project passes through `migrateProject` before the
 * app uses it. When the document shape changes:
 *   1. bump `CURRENT_SCHEMA_VERSION` (and the literal in `studio.ts` / `schema.ts`),
 *   2. append one step to `PROJECT_MIGRATIONS` that converts the previous version,
 *   3. never edit a step that has shipped — users may still have files at that version.
 */
export const CURRENT_SCHEMA_VERSION = '2.0.0' as const;

type ProjectDoc = Record<string, unknown>;

export interface ProjectMigration {
  from: string;
  to: string;
  /** One line on what changed, for the changelog and debugging. */
  description: string;
  /** Receives a private copy: mutate and return it. */
  migrate: (project: ProjectDoc) => ProjectDoc;
}

/** Ordered conversion steps, oldest first. Empty while 2.0.0 is the only shape. */
export const PROJECT_MIGRATIONS: readonly ProjectMigration[] = [];

export type MigrationFailureReason = 'not-a-project' | 'newer-version' | 'no-migration-path';

export type MigrationResult =
  | {
      ok: true;
      project: StudioProject;
      fromVersion: string;
      /** True when the document was converted or defaults were filled in (worth saving back). */
      changed: boolean;
    }
  | { ok: false; reason: MigrationFailureReason; version?: string; message: string };

/** Compares dotted numeric versions ("2.10.0" > "2.9.1"). Missing parts count as 0. */
export function compareSchemaVersions(a: string, b: string): number {
  const pa = a.split('.').map((n) => Number.parseInt(n, 10) || 0);
  const pb = b.split('.').map((n) => Number.parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff < 0 ? -1 : 1;
  }
  return 0;
}

function isPlainObject(value: unknown): value is ProjectDoc {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Fills defaults for optional collections that older saves may lack.
 * Returns true when it changed anything.
 */
function fillCurrentDefaults(project: ProjectDoc): boolean {
  let changed = false;
  if (!Array.isArray(project.screenFlows)) {
    project.screenFlows = [];
    changed = true;
  }
  if (!Array.isArray(project.snapshots)) {
    project.snapshots = [];
    changed = true;
  }
  return changed;
}

/** Brings a stored or imported project to the current schema version. Never throws. */
export function migrateProject(
  raw: unknown,
  migrations: readonly ProjectMigration[] = PROJECT_MIGRATIONS,
  targetVersion: string = CURRENT_SCHEMA_VERSION,
): MigrationResult {
  if (
    !isPlainObject(raw) ||
    typeof raw.schemaVersion !== 'string' ||
    !isPlainObject(raw.artboards)
  ) {
    return {
      ok: false,
      reason: 'not-a-project',
      message: 'Modu 프로젝트 파일이 아니에요.',
    };
  }

  const fromVersion = raw.schemaVersion;
  if (compareSchemaVersions(fromVersion, targetVersion) > 0) {
    return {
      ok: false,
      reason: 'newer-version',
      version: fromVersion,
      message: `더 새 버전(${fromVersion})의 Modu Studio에서 만든 파일이에요. 페이지를 새로 고친 뒤 다시 열어 주세요.`,
    };
  }

  let doc: ProjectDoc = structuredClone(raw);
  let version = fromVersion;
  const visited = new Set<string>();
  while (compareSchemaVersions(version, targetVersion) < 0) {
    const step = migrations.find((m) => m.from === version);
    if (!step || visited.has(step.from)) {
      return {
        ok: false,
        reason: 'no-migration-path',
        version: fromVersion,
        message: `이 파일 버전(${fromVersion})은 지금 버전으로 바꿀 수 없어요.`,
      };
    }
    visited.add(step.from);
    doc = step.migrate(doc);
    doc.schemaVersion = step.to;
    version = step.to;
  }

  const filled = fillCurrentDefaults(doc);
  return {
    ok: true,
    project: doc as unknown as StudioProject,
    fromVersion,
    changed: fromVersion !== version || filled,
  };
}
