import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { initial, type State } from "../core/state";
import type {
  LearnerRepository,
  LearnerSession,
  Update,
} from "../core/learnerRepository";

const Data = createContext<
  { state: State; update: (change: Update) => Promise<boolean> } | undefined
>(undefined);

export function Store({
  children,
  repository,
}: {
  children: ReactNode;
  repository: LearnerRepository;
}) {
  const [state, setState] = useState(initial);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const session = useRef<LearnerSession>();
  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    void repository
      .connect()
      .then(async (connection) => {
        if (!active) {
          connection.close();
          return;
        }
        session.current = connection;
        const refresh = async () => {
          try {
            const saved = await connection.read();
            if (active) {
              setState(saved);
              setReady(true);
            }
          } catch (cause) {
            if (active) setError(String(cause));
          }
        };
        unsubscribe = connection.onChange(() => void refresh());
        await refresh();
      })
      .catch((cause) => {
        if (active) setError(String(cause));
      });
    return () => {
      active = false;
      unsubscribe?.();
      session.current?.close();
      session.current = undefined;
    };
  }, [repository]);
  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);
  const update = async (change: Update) => {
    const connection = session.current;
    if (!connection) return false;
    try {
      const saved = await connection.update(change);
      if (session.current === connection) {
        setState(saved);
        setError("");
      }
      return true;
    } catch (cause) {
      if (session.current === connection)
        setError(`Không lưu được thay đổi. ${String(cause)}`);
      return false;
    }
  };
  return (
    <Data.Provider value={{ state, update }}>
      {error && (
        <p role="alert" className="notice">
          {error}
        </p>
      )}
      {ready
        ? children
        : !error && <p className="notice">Đang mở sổ học tập…</p>}
    </Data.Provider>
  );
}
export function useLearner() {
  const data = useContext(Data);
  if (!data) throw new Error("Learner store unavailable");
  return data;
}
