/**
 * Browser-persistent IndexedDB store for:
 *  - Full-resolution original-quality image binaries (ZERO compression, ZERO resizing)
 *  - Real PDF document binaries (strictly validated PDF-only)
 *  - Structured CMS state (no 5MB localStorage ceiling)
 */

export type MediaKind = 'image' | 'pdf';

export interface MediaAssetMeta {
  id: string;
  kind: MediaKind;
  name: string;
  title: string;
  alt: string;
  caption: string;
  mimeType: string;
  size: number;
  width?: number;
  height?: number;
  createdAt: string;
}

interface StoredMediaRecord extends MediaAssetMeta {
  blob: Blob;
}

const DB_NAME = 'eimatech_cms_db';
const DB_VERSION = 1;
const STORE_MEDIA = 'media';
const STORE_STATE = 'cms_state';
const STATE_KEY = 'site_content_v1';

export const MEDIA_URI_PREFIX = 'media:';

export function isMediaUri(src?: string | null): boolean {
  return Boolean(src && src.startsWith(MEDIA_URI_PREFIX));
}

export function extractMediaId(src: string): string {
  return src.slice(MEDIA_URI_PREFIX.length);
}

export function toMediaUri(id: string): string {
  return `${MEDIA_URI_PREFIX}${id}`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function isPdfFile(file: File): boolean {
  const lowerName = file.name.toLowerCase();
  const hasPdfExt = lowerName.endsWith('.pdf');
  const hasPdfMime = file.type === 'application/pdf' || file.type === 'application/x-pdf';
  return hasPdfExt || hasPdfMime;
}

export function isImageFile(file: File): boolean {
  if (file.type.startsWith('image/')) return true;
  return /\.(png|jpe?g|webp|gif|bmp|tiff?|avif|svg|ico|heic|heif)$/i.test(file.name);
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_MEDIA)) {
        db.createObjectStore(STORE_MEDIA, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_STATE)) {
        db.createObjectStore(STORE_STATE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open media DB.'));
  });
  return dbPromise;
}

// In-memory cache of Object URLs so uploaded high-res images & PDFs render instantaneously
const objectUrlCache = new Map<string, string>();

function getOrCreateObjectUrl(id: string, blob: Blob): string {
  const existing = objectUrlCache.get(id);
  if (existing) return existing;
  const created = URL.createObjectURL(blob);
  objectUrlCache.set(id, created);
  return created;
}

function measureImageDimensions(blob: Blob): Promise<{ width: number; height: number } | null> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const dims = { width: img.naturalWidth, height: img.naturalHeight };
      URL.revokeObjectURL(url);
      resolve(dims);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    img.src = url;
  });
}

function stripBlob(record: StoredMediaRecord): MediaAssetMeta {
  const { blob: _blob, ...meta } = record;
  void _blob;
  return meta;
}

/**
 * Stores the exact original File Blob untouched (zero resizing, zero re-encoding,
 * full original resolution & quality preserved).
 */
export async function saveMediaFile(
  file: File,
  restrict?: MediaKind
): Promise<MediaAssetMeta> {
  const detectedIsPdf = isPdfFile(file);
  const detectedIsImage = isImageFile(file);

  if (restrict === 'pdf' && !detectedIsPdf) {
    throw new Error('PDF_ONLY');
  }
  if (restrict === 'image' && !detectedIsImage) {
    throw new Error('IMAGE_ONLY');
  }
  if (!detectedIsPdf && !detectedIsImage) {
    throw new Error('UNSUPPORTED_TYPE');
  }

  const kind: MediaKind = detectedIsPdf ? 'pdf' : 'image';
  const id = `m_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const dims = kind === 'image' ? await measureImageDimensions(file) : null;

  const baseTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim();
  const record: StoredMediaRecord = {
    id,
    kind,
    name: file.name,
    title: baseTitle || file.name,
    alt: baseTitle || file.name,
    caption: '',
    mimeType: file.type || (kind === 'pdf' ? 'application/pdf' : 'image/png'),
    size: file.size,
    width: dims?.width,
    height: dims?.height,
    createdAt: new Date().toISOString(),
    blob: file,
  };

  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_MEDIA, 'readwrite');
    tx.objectStore(STORE_MEDIA).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to save media file.'));
  });

  // Prime cache immediately for instant preview
  getOrCreateObjectUrl(id, file);
  return stripBlob(record);
}

export async function listMediaAssets(): Promise<MediaAssetMeta[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_MEDIA, 'readonly');
    const req = tx.objectStore(STORE_MEDIA).getAll();
    req.onsuccess = () => {
      const records = (req.result as StoredMediaRecord[]) || [];
      records.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      // Warm URL cache for fast grid rendering
      for (const rec of records) {
        if (rec.blob) {
          getOrCreateObjectUrl(rec.id, rec.blob);
        }
      }
      resolve(records.map(stripBlob));
    };
    req.onerror = () => reject(req.error ?? new Error('Failed to list media.'));
  });
}

export async function updateMediaAssetMeta(
  id: string,
  patch: Partial<Pick<MediaAssetMeta, 'title' | 'alt' | 'caption'>>
): Promise<MediaAssetMeta | null> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_MEDIA, 'readwrite');
    const store = tx.objectStore(STORE_MEDIA);
    const getReq = store.get(id);
    getReq.onsuccess = () => {
      const existing = getReq.result as StoredMediaRecord | undefined;
      if (!existing) {
        resolve(null);
        return;
      }
      const updated: StoredMediaRecord = { ...existing, ...patch };
      store.put(updated);
      tx.oncomplete = () => resolve(stripBlob(updated));
    };
    getReq.onerror = () => reject(getReq.error);
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteMediaAsset(id: string): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_MEDIA, 'readwrite');
    tx.objectStore(STORE_MEDIA).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to delete media.'));
  });
  const cached = objectUrlCache.get(id);
  if (cached) {
    URL.revokeObjectURL(cached);
    objectUrlCache.delete(id);
  }
}

export async function getMediaBlob(id: string): Promise<Blob | null> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_MEDIA, 'readonly');
    const req = tx.objectStore(STORE_MEDIA).get(id);
    req.onsuccess = () => {
      const rec = req.result as StoredMediaRecord | undefined;
      resolve(rec?.blob ?? null);
    };
    req.onerror = () => reject(req.error ?? new Error('Failed to load media blob.'));
  });
}

export async function getMediaObjectUrl(id: string): Promise<string | null> {
  const cached = objectUrlCache.get(id);
  if (cached) return cached;
  const blob = await getMediaBlob(id);
  if (!blob) return null;
  return getOrCreateObjectUrl(id, blob);
}

export function getCachedMediaObjectUrl(id: string): string | null {
  return objectUrlCache.get(id) ?? null;
}

export async function getMediaPdfData(
  id: string
): Promise<{ bytes: Uint8Array; blobUrl: string; filename: string } | null> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_MEDIA, 'readonly');
    const req = tx.objectStore(STORE_MEDIA).get(id);
    req.onsuccess = async () => {
      const rec = req.result as StoredMediaRecord | undefined;
      if (!rec?.blob) {
        resolve(null);
        return;
      }
      try {
        const buffer = await rec.blob.arrayBuffer();
        const bytes = new Uint8Array(buffer);
        const blobUrl = getOrCreateObjectUrl(rec.id, rec.blob);
        resolve({ bytes, blobUrl, filename: rec.name });
      } catch (err) {
        reject(err);
      }
    };
    req.onerror = () => reject(req.error ?? new Error('Failed to read PDF bytes.'));
  });
}

export async function loadCmsStateFromDb<T>(): Promise<T | null> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_STATE, 'readonly');
    const req = tx.objectStore(STORE_STATE).get(STATE_KEY);
    req.onsuccess = () => resolve((req.result as T) ?? null);
    req.onerror = () => reject(req.error ?? new Error('Failed to read CMS state.'));
  });
}

export async function saveCmsStateToDb<T>(state: T): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_STATE, 'readwrite');
    tx.objectStore(STORE_STATE).put(state, STATE_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to save CMS state.'));
  });
}

export async function clearCmsStateInDb(): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_STATE, 'readwrite');
    tx.objectStore(STORE_STATE).delete(STATE_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to clear CMS state.'));
  });
}
