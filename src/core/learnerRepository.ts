import type { State } from "./state";

export type Update = (state: State) => State;

export interface LearnerSession {
  read(): Promise<State>;
  update(change: Update): Promise<State>;
  onChange(listener: () => void): () => void;
  close(): void;
}

export interface LearnerRepository {
  connect(): Promise<LearnerSession>;
}
