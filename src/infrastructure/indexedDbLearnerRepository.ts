import type { LearnerRepository, Update } from "../core/learnerRepository";
import {
  initial,
  migrateBackup,
  validBackup,
  type Locale,
  type State,
} from "../core/state";

function legacyLanguage(): Locale {
  try {
    return localStorage.getItem("ba-language") === "en" ? "en" : "vi";
  } catch {
    return "vi";
  }
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("ba-with-love", 3);
    request.onupgradeneeded = (event) => {
      if (event.oldVersion === 0) request.result.createObjectStore("learner");
      else if (request.transaction) {
        const store = request.transaction.objectStore("learner");
        const read = store.get("profile");
        read.onsuccess = () => {
          const migrated = migrateBackup(read.result, legacyLanguage());
          if (migrated) store.put(migrated, "profile");
        };
      }
    };
    let blocked = false;
    request.onsuccess = () => {
      if (blocked) {
        request.result.close();
        return;
      }
      request.result.onversionchange = () => request.result.close();
      resolve(request.result);
    };
    request.onerror = () => reject(request.error);
    request.onblocked = () => {
      blocked = true;
      reject(new Error("Hãy đóng các thẻ khác đang mở ứng dụng."));
    };
  });
}

function transact(db: IDBDatabase, update?: Update): Promise<State> {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      "learner",
      update ? "readwrite" : "readonly",
    );
    const store = transaction.objectStore("learner");
    const read = store.get("profile");
    let state: State;
    let failure: unknown;
    read.onsuccess = () => {
      try {
        const stored: unknown = read.result;
        if (stored !== undefined && !validBackup(stored))
          throw new Error("Dữ liệu đã lưu không hợp lệ.");
        state = stored ?? initial(legacyLanguage());
        if (update) {
          state = update(state);
          store.put(state, "profile");
        }
      } catch (cause) {
        failure = cause;
        transaction.abort();
      }
    };
    transaction.oncomplete = () => resolve(state);
    transaction.onabort = () => reject(failure ?? transaction.error);
  });
}

export const indexedDbLearnerRepository: LearnerRepository = {
  async connect() {
    const db = await openDatabase();
    const channel =
      typeof BroadcastChannel === "function"
        ? new BroadcastChannel("ba-with-love")
        : undefined;
    return {
      read: () => transact(db),
      async update(change) {
        const state = await transact(db, change);
        try {
          channel?.postMessage("saved");
        } catch {
          // An already committed save succeeds even if peer tabs cannot be notified.
        }
        return state;
      },
      onChange(listener) {
        channel?.addEventListener("message", listener);
        return () => channel?.removeEventListener("message", listener);
      },
      close() {
        channel?.close();
        db.close();
      },
    };
  },
};
