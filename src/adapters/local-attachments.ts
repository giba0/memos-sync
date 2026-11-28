const databaseName = 'memos-sync-attachments';
const storeName = 'payloads';

let database: Promise<IDBDatabase> | undefined;

function openDatabase(): Promise<IDBDatabase> {
  database ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  }).catch((error) => {
    database = undefined;
    throw error;
  });
  return database;
}

export async function storeAttachments(attachments: Array<{ id: string; base64Content?: string }>): Promise<void> {
  if (!attachments.length) return;
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readwrite');
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error);
    const store = transaction.objectStore(storeName);
    for (const attachment of attachments) store.put(attachment.base64Content ?? '', attachment.id);
  });
}

export async function loadAttachment(id: string): Promise<string | undefined> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName).objectStore(storeName).get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function deleteAttachments(ids: string[]): Promise<void> {
  if (!ids.length) return;
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readwrite');
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error);
    const store = transaction.objectStore(storeName);
    for (const id of ids) store.delete(id);
  });
}

// Composer drafts use the same device-local database, but a separate key
// namespace so draft payloads never enter synchronized plugin state.
export async function storeDraftAttachment(id: string, base64Content: string): Promise<void> {
  await storeAttachments([{ id: `draft:${id}`, base64Content }]);
}

export async function loadDraftAttachment(id: string): Promise<string | undefined> {
  return loadAttachment(`draft:${id}`);
}

export async function deleteDraftAttachments(ids: string[]): Promise<void> {
  await deleteAttachments(ids.map((id) => `draft:${id}`));
}
