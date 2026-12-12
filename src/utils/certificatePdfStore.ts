import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface StoredCertificatePdf {
  id: string;
  certId: string;
  fileName: string;
  mimeType: string;
  size: number;
  pageCount: number;
  previewDataUrl: string;
  pdfBlob: Blob;
  uploadedAt: number;
}

const DB_NAME = 'sneha_portfolio_certificate_pdfs';
const DB_VERSION = 1;
const STORE_NAME = 'certificate_pdfs';

function openPdfDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('certId', 'certId', { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error || new Error('Failed to open certificate database'));
  });
}

export async function loadAllCertificatePdfs(): Promise<
  Record<string, StoredCertificatePdf[]>
> {
  try {
    const db = await openPdfDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();

      req.onsuccess = () => {
        const rows = (req.result || []) as StoredCertificatePdf[];
        rows.sort((a, b) => a.uploadedAt - b.uploadedAt);
        const grouped: Record<string, StoredCertificatePdf[]> = {};
        for (const item of rows) {
          if (!grouped[item.certId]) {
            grouped[item.certId] = [];
          }
          grouped[item.certId].push(item);
        }
        resolve(grouped);
      };

      req.onerror = () =>
        reject(req.error || new Error('Failed to read stored PDFs'));
    });
  } catch {
    return {};
  }
}

export async function saveCertificatePdfToDb(
  record: StoredCertificatePdf
): Promise<void> {
  try {
    const db = await openPdfDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () =>
        reject(tx.error || new Error('Failed to save certificate PDF'));
    });
  } catch {
    // Fallback to in-memory state if IndexedDB is blocked
  }
}

export async function deleteCertificatePdfFromDb(id: string): Promise<void> {
  try {
    const db = await openPdfDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () =>
        reject(tx.error || new Error('Failed to delete certificate PDF'));
    });
  } catch {
    // Ignore DB deletion error in restricted contexts
  }
}

export async function deleteAllPdfsForCertFromDb(
  certId: string
): Promise<void> {
  try {
    const db = await openPdfDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const index = store.index('certId');
      const req = index.getAllKeys(certId);

      req.onsuccess = () => {
        const keys = req.result || [];
        for (const key of keys) {
          store.delete(key);
        }
      };

      tx.oncomplete = () => resolve();
      tx.onerror = () =>
        reject(tx.error || new Error('Failed to clear certificate PDFs'));
    });
  } catch {
    // Ignore DB clear error in restricted contexts
  }
}

export async function renderPdfFirstPagePreview(
  file: Blob
): Promise<{ previewDataUrl: string; pageCount: number }> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdfDoc = await loadingTask.promise;

  try {
    const page = await pdfDoc.getPage(1);
    const baseViewport = page.getViewport({ scale: 1 });
    const targetWidth = 1080;
    const scale = Math.min(2.4, Math.max(1.2, targetWidth / baseViewport.width));
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable');
    }

    // Paint crisp white paper backdrop before rendering PDF page
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({
      canvasContext: ctx,
      viewport,
      canvas,
    }).promise;

    const previewDataUrl = canvas.toDataURL('image/jpeg', 0.92);
    return {
      previewDataUrl,
      pageCount: pdfDoc.numPages,
    };
  } finally {
    await loadingTask.destroy();
  }
}

export async function loadPdfDocumentFromBlob(blob: Blob) {
  const arrayBuffer = await blob.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const doc = await loadingTask.promise;
  return {
    doc,
    destroy: () => loadingTask.destroy(),
  };
}

const pdfBytesCache = new Map<string, ArrayBuffer>();
const inFlightPdfBytes = new Map<string, Promise<ArrayBuffer>>();

async function fetchPdfBytesCached(url: string): Promise<ArrayBuffer> {
  const cached = pdfBytesCache.get(url);
  if (cached) return cached;

  const existing = inFlightPdfBytes.get(url);
  if (existing) return existing;

  const promise = fetch(url).then(async (response) => {
    if (!response.ok) {
      throw new Error(`Failed to fetch PDF (${response.status})`);
    }
    const buffer = await response.arrayBuffer();
    pdfBytesCache.set(url, buffer);
    return buffer;
  });

  inFlightPdfBytes.set(url, promise);
  try {
    return await promise;
  } finally {
    inFlightPdfBytes.delete(url);
  }
}

const urlPreviewCache = new Map<
  string,
  { previewDataUrl: string; pageCount: number }
>();

const inFlightUrlPreviews = new Map<
  string,
  Promise<{ previewDataUrl: string; pageCount: number }>
>();

// Per-URL rendered page image cache (pageNumber -> crisp JPEG object URL / data URL)
const pdfPagesCache = new Map<string, Map<number, string>>();
const pdfPageCountCache = new Map<string, number>();
const priorityUrls = new Set<string>();
const inFlightAllPages = new Map<string, Promise<void>>();

type PageReadyListener = (
  pageNumber: number,
  imageUrl: string,
  pageCount: number
) => void;
const pageListeners = new Map<string, Set<PageReadyListener>>();

// Gentle background queue so pre-warming all multi-page PDFs never stalls UI animations
const backgroundPrewarmQueue: string[] = [];
let backgroundPrewarmRunning = false;

function getOrCreatePageMap(url: string): Map<number, string> {
  let map = pdfPagesCache.get(url);
  if (!map) {
    map = new Map<number, string>();
    pdfPagesCache.set(url, map);
  }
  return map;
}

function notifyPageReady(
  url: string,
  pageNumber: number,
  imageUrl: string,
  pageCount: number
) {
  const listeners = pageListeners.get(url);
  if (!listeners) return;
  for (const listener of listeners) {
    listener(pageNumber, imageUrl, pageCount);
  }
}

async function canvasToFastImageUrl(canvas: HTMLCanvasElement): Promise<string> {
  if (typeof canvas.toBlob === 'function') {
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', 0.9)
    );
    if (blob) {
      return URL.createObjectURL(blob);
    }
  }
  return canvas.toDataURL('image/jpeg', 0.9);
}

async function renderSinglePdfPageToUrl(
  pdfDoc: pdfjsLib.PDFDocumentProxy,
  pageNumber: number,
  targetWidth = 1400
): Promise<string> {
  const page = await pdfDoc.getPage(pageNumber);
  const baseViewport = page.getViewport({ scale: 1 });
  const scale = Math.min(2.6, Math.max(1.25, targetWidth / baseViewport.width));
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement('canvas');
  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  await page.render({
    canvasContext: ctx,
    viewport,
    canvas,
  }).promise;

  const imageUrl = await canvasToFastImageUrl(canvas);
  // Release canvas backing store immediately
  canvas.width = 0;
  canvas.height = 0;
  return imageUrl;
}

function yieldFrame(ms = 16): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function enqueueBackgroundPrewarm(url: string) {
  if (
    inFlightAllPages.has(url) ||
    backgroundPrewarmQueue.includes(url)
  ) {
    return;
  }
  const count = pdfPageCountCache.get(url);
  const cachedMap = pdfPagesCache.get(url);
  if (count && cachedMap && cachedMap.size >= count) {
    return;
  }
  backgroundPrewarmQueue.push(url);
  if (!backgroundPrewarmRunning) {
    void drainBackgroundPrewarmQueue();
  }
}

async function drainBackgroundPrewarmQueue() {
  if (backgroundPrewarmRunning) return;
  backgroundPrewarmRunning = true;
  try {
    // Allow initial paint and intro animations to settle first
    await yieldFrame(500);
    while (backgroundPrewarmQueue.length > 0) {
      // Wait briefly while any user-requested priority PDF is actively rendering
      while (priorityUrls.size > 0) {
        await yieldFrame(80);
      }
      const nextUrl = backgroundPrewarmQueue.shift();
      if (!nextUrl) continue;
      await prewarmPdfAllPagesFromUrl(nextUrl, false);
      await yieldFrame(32);
    }
  } finally {
    backgroundPrewarmRunning = false;
  }
}

export function getCachedPdfPreviewFromUrl(
  url: string
): { previewDataUrl: string; pageCount: number } | null {
  return urlPreviewCache.get(url) || null;
}

export function getCachedPdfPagesFromUrl(url: string): {
  pages: Record<number, string>;
  pageCount: number | null;
} {
  const map = pdfPagesCache.get(url);
  const pages: Record<number, string> = {};
  if (map) {
    map.forEach((value, key) => {
      pages[key] = value;
    });
  }
  return {
    pages,
    pageCount: pdfPageCountCache.get(url) ?? urlPreviewCache.get(url)?.pageCount ?? null,
  };
}

export function subscribePdfPagesFromUrl(
  url: string,
  listener: PageReadyListener
): () => void {
  let set = pageListeners.get(url);
  if (!set) {
    set = new Set<PageReadyListener>();
    pageListeners.set(url, set);
  }
  set.add(listener);
  return () => {
    const current = pageListeners.get(url);
    if (!current) return;
    current.delete(listener);
    if (current.size === 0) {
      pageListeners.delete(url);
    }
  };
}

export async function prewarmPdfAllPagesFromUrl(
  url: string,
  priority = false
): Promise<void> {
  if (priority) {
    priorityUrls.add(url);
  }

  const cachedCount = pdfPageCountCache.get(url);
  const existingMap = pdfPagesCache.get(url);
  if (cachedCount && existingMap && existingMap.size >= cachedCount) {
    if (priority) priorityUrls.delete(url);
    return;
  }

  const inFlight = inFlightAllPages.get(url);
  if (inFlight) {
    try {
      await inFlight;
    } finally {
      if (priority) priorityUrls.delete(url);
    }
    return;
  }

  const task = (async () => {
    const bytes = await fetchPdfBytesCached(url);
    const loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(bytes.slice(0)),
    });
    const pdfDoc = await loadingTask.promise;

    try {
      const totalPages = pdfDoc.numPages;
      pdfPageCountCache.set(url, totalPages);
      const pageMap = getOrCreatePageMap(url);

      const missingPages: number[] = [];
      for (let p = 1; p <= totalPages; p++) {
        if (!pageMap.has(p)) {
          missingPages.push(p);
        }
      }

      if (missingPages.length === 0) return;

      // Render in small batches when priority is active (user opened/hovered), or gently 1-by-1 in background
      let idx = 0;
      while (idx < missingPages.length) {
        const isHighPriority = priorityUrls.has(url);
        const batchSize = isHighPriority ? 3 : 1;
        const batch = missingPages.slice(idx, idx + batchSize);
        idx += batch.length;

        await Promise.all(
          batch.map(async (pageNum) => {
            if (pageMap.has(pageNum)) return;
            try {
              const imageUrl = await renderSinglePdfPageToUrl(
                pdfDoc,
                pageNum,
                1400
              );
              pageMap.set(pageNum, imageUrl);
              if (pageNum === 1 && !urlPreviewCache.has(url)) {
                urlPreviewCache.set(url, {
                  previewDataUrl: imageUrl,
                  pageCount: totalPages,
                });
              }
              notifyPageReady(url, pageNum, imageUrl, totalPages);
            } catch {
              // Skip individual page render error
            }
          })
        );

        if (!isHighPriority && idx < missingPages.length) {
          await yieldFrame(20);
        }
      }
    } finally {
      await loadingTask.destroy();
    }
  })();

  inFlightAllPages.set(url, task);
  try {
    await task;
  } finally {
    inFlightAllPages.delete(url);
    if (priority) priorityUrls.delete(url);
  }
}

export async function renderPdfFirstPagePreviewFromUrl(
  url: string
): Promise<{ previewDataUrl: string; pageCount: number }> {
  const cached = urlPreviewCache.get(url);
  if (cached) {
    if (cached.pageCount > 1) {
      enqueueBackgroundPrewarm(url);
    }
    return cached;
  }

  const existing = inFlightUrlPreviews.get(url);
  if (existing) return existing;

  const promise = (async () => {
    const bytes = await fetchPdfBytesCached(url);
    const loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(bytes.slice(0)),
    });
    const pdfDoc = await loadingTask.promise;

    try {
      const totalPages = pdfDoc.numPages;
      pdfPageCountCache.set(url, totalPages);

      const pageMap = getOrCreatePageMap(url);
      let imageUrl = pageMap.get(1);
      if (!imageUrl) {
        imageUrl = await renderSinglePdfPageToUrl(pdfDoc, 1, 1400);
        pageMap.set(1, imageUrl);
        notifyPageReady(url, 1, imageUrl, totalPages);
      }

      const result = {
        previewDataUrl: imageUrl,
        pageCount: totalPages,
      };
      urlPreviewCache.set(url, result);

      // Automatically pre-render remaining pages in the background so scrolling is instant
      if (totalPages > 1) {
        enqueueBackgroundPrewarm(url);
      }

      return result;
    } finally {
      await loadingTask.destroy();
    }
  })();

  inFlightUrlPreviews.set(url, promise);
  try {
    return await promise;
  } finally {
    inFlightUrlPreviews.delete(url);
  }
}

export async function loadPdfDocumentFromUrl(url: string) {
  const bytes = await fetchPdfBytesCached(url);
  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(bytes.slice(0)),
  });
  const doc = await loadingTask.promise;
  return {
    doc,
    destroy: () => loadingTask.destroy(),
  };
}
