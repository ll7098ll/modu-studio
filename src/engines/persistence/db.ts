import Dexie, { type EntityTable } from 'dexie';
import type { CustomPrefab, StudioProject } from '@/types/studio';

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

export async function saveProjectToDb(project: StudioProject): Promise<void> {
  await db.projects.put({
    id: project.id,
    name: project.name,
    updatedAt: project.updatedAt,
    data: project,
  });
}

export async function listProjectsFromDb(): Promise<StoredProjectRecord[]> {
  return db.projects.orderBy('updatedAt').reverse().toArray();
}

export async function loadProjectFromDb(id: string): Promise<StudioProject | undefined> {
  const rec = await db.projects.get(id);
  return rec?.data;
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
