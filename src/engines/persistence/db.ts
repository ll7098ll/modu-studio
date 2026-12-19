import Dexie, { type EntityTable } from 'dexie';
import type { CustomPrefab, StudioProject } from '@/types/studio';
import { migrateProject } from './migrations';

export interface StoredProjectRecord {
  id: string;
  name: string;
  updatedAt: string;
  data: StudioProject;
}

export interface StoredPrefabRecord {
  id: string;
  name: string;
  createdAt: string;
  data: CustomPrefab;
}

export interface StoredBlobRecord {
  id: string;
  mimeType: string;
  createdAt: string;
  blob: Blob;
}

class BlockSpecDatabase extends Dexie {
  projects!: EntityTable<StoredProjectRecord, 'id'>;
  prefabs!: EntityTable<StoredPrefabRecord, 'id'>;
  blobs!: EntityTable<StoredBlobRecord, 'id'>;

  constructor() {
    super('BlockSpecStudioDB');
    this.version(1).stores({
      projects: 'id, name, updatedAt',
      prefabs: 'id, name, createdAt',
      blobs: 'id, createdAt',
    });
  }
}

export const db = new BlockSpecDatabase();

const objectUrlCache = new Map<string, string>();

export async function saveBlob(id: string, blob: Blob): Promise<string> {
  await db.blobs.put({
    id,
    mimeType: blob.type || 'image/png',
    createdAt: new Date().toISOString(),
    blob,
  });
  const existing = objectUrlCache.get(id);
  if (existing) {
    URL.revokeObjectURL(existing);
    objectUrlCache.delete(id);
  }
  const url = URL.createObjectURL(blob);
  objectUrlCache.set(id, url);
  return url;
}

export async function getBlob(id: string): Promise<Blob | undefined> {
  const rec = await db.blobs.get(id);
  return rec?.blob;
}

export async function getBlobObjectUrl(id: string): Promise<string | null> {
  const cached = objectUrlCache.get(id);
  if (cached) return cached;
  const blob = await getBlob(id);
  if (!blob) return null;
  const url = URL.createObjectURL(blob);
  objectUrlCache.set(id, url);
  return url;
}

export async function deleteBlob(id: string): Promise<void> {
  const cached = objectUrlCache.get(id);
  if (cached) {
    URL.revokeObjectURL(cached);
    objectUrlCache.delete(id);
  }
  await db.blobs.delete(id);
}

/** Blob ids a stored project points at (snapshots and reference overlays). */
export function blobIdsReferencedBy(project: unknown): string[] {
  if (typeof project !== 'object' || project === null) return [];
  const doc = project as {
    snapshots?: Array<{ blobId?: unknown; sliceBlobIds?: unknown }>;
    artboards?: Record<string, { referenceOverlays?: Array<{ blobId?: unknown }> }>;
  };
  const ids: string[] = [];
  const add = (id: unknown) => {
    if (typeof id === 'string' && id) ids.push(id);
  };
  for (const snap of Array.isArray(doc.snapshots) ? doc.snapshots : []) {
    add(snap?.blobId);
    if (Array.isArray(snap?.sliceBlobIds)) snap.sliceBlobIds.forEach(add);
  }
  for (const ab of Object.values(doc.artboards ?? {})) {
    for (const overlay of Array.isArray(ab?.referenceOverlays) ? ab.referenceOverlays : []) {
      add(overlay?.blobId);
    }
  }
  return ids;
}

/**
 * Deletes stored images that no saved project uses any more (removed
 * snapshots, reference images, deleted projects). Blobs younger than
 * `minAgeMs` are kept: another tab may have saved one whose project is not
 * written yet. Returns how many were removed.
 */
export async function collectUnreferencedBlobs(minAgeMs = 10 * 60 * 1000): Promise<number> {
  const projects = await db.projects.toArray();
  const referenced = new Set(projects.flatMap((p) => blobIdsReferencedBy(p.data)));
  const cutoff = Date.now() - minAgeMs;
  const stale = (await db.blobs.toArray()).filter((b) => {
    const created = Date.parse(b.createdAt);
    return !referenced.has(b.id) && (Number.isNaN(created) || created <= cutoff);
  });
  for (const blob of stale) {
    await deleteBlob(blob.id);
  }
  return stale.length;
}

export async function saveProjectToDb(project: StudioProject): Promise<void> {
  await db.projects.put({
    id: project.id,
    name: project.name,
    updatedAt: project.updatedAt,
    data: project,
  });
}

/** Skipped record ids already logged this session. */
const reportedSkips = new Set<string>();

/**
 * Runs stored records through the schema migrations. Records that cannot be
 * read by this version (made by a newer build) stay in the database untouched
 * and are left out of the result. Converted records are written back.
 */
async function migrateStoredRecords(rows: StoredProjectRecord[]): Promise<StoredProjectRecord[]> {
  const usable: StoredProjectRecord[] = [];
  const toWriteBack: StoredProjectRecord[] = [];
  for (const row of rows) {
    const result = migrateProject(row.data);
    if (!result.ok) {
      if (reportedSkips.has(row.id)) continue;
      reportedSkips.add(row.id);
      console.warn(`[modu] 프로젝트 "${row.name}"(${row.id})를 건너뜀: ${result.message}`);
      continue;
    }
    const next = { ...row, data: result.project };
    usable.push(next);
    if (result.changed) toWriteBack.push(next);
  }
  if (toWriteBack.length > 0) {
    await db.projects.bulkPut(toWriteBack);
  }
  return usable;
}

export async function listProjectsFromDb(): Promise<StoredProjectRecord[]> {
  const rows = await db.projects.orderBy('updatedAt').reverse().toArray();
  return migrateStoredRecords(rows);
}

export async function loadProjectFromDb(id: string): Promise<StudioProject | undefined> {
  const rec = await db.projects.get(id);
  if (!rec) return undefined;
  const [migrated] = await migrateStoredRecords([rec]);
  return migrated?.data;
}

export async function deleteProjectFromDb(id: string): Promise<void> {
  await db.projects.delete(id);
}

export async function savePrefabToDb(prefab: CustomPrefab): Promise<void> {
  await db.prefabs.put({
    id: prefab.id,
    name: prefab.name,
    createdAt: prefab.createdAt,
    data: prefab,
  });
}

export async function listPrefabsFromDb(): Promise<CustomPrefab[]> {
  const rows = await db.prefabs.orderBy('createdAt').reverse().toArray();
  return rows.map((r) => r.data);
}

export async function deletePrefabFromDb(id: string): Promise<void> {
  await db.prefabs.delete(id);
}
