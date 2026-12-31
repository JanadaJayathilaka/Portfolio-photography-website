import type { Website } from "@/types";

export interface HistoryState {
  readonly past: readonly Website[];
  readonly future: readonly Website[];
  readonly lastCommitTimestamp: number;
  readonly lastCommitGroupKey: string | null;
}

const MAX_HISTORY_SIZE = 50;
const COALESCE_WINDOW_MS = 650;

export const INITIAL_HISTORY_STATE: HistoryState = {
  past: [],
  future: [],
  lastCommitTimestamp: 0,
  lastCommitGroupKey: null,
};

/**
 * Pure immutable history transition helper.
 * Groups rapid consecutive edits on the same field (groupKey) within COALESCE_WINDOW_MS
 * so typing a sentence becomes a single undo transaction.
 */
export function recordHistorySnapshot(
  history: HistoryState,
  previousSnapshot: Website,
  groupKey?: string
): HistoryState {
  const now = Date.now();
  const shouldCoalesce =
    Boolean(groupKey) &&
    history.lastCommitGroupKey === groupKey &&
    now - history.lastCommitTimestamp < COALESCE_WINDOW_MS &&
    history.past.length > 0;

  if (shouldCoalesce) {
    return {
      ...history,
      future: [],
      lastCommitTimestamp: now,
    };
  }

  const nextPast = [...history.past, previousSnapshot];
  const trimmedPast =
    nextPast.length > MAX_HISTORY_SIZE
      ? nextPast.slice(nextPast.length - MAX_HISTORY_SIZE)
      : nextPast;

  return {
    past: trimmedPast,
    future: [],
    lastCommitTimestamp: now,
    lastCommitGroupKey: groupKey ?? null,
  };
}

export function performUndo(
  history: HistoryState,
  currentWebsite: Website
): { website: Website; history: HistoryState } | null {
  if (history.past.length === 0) return null;

  const previous = history.past[history.past.length - 1];
  const nextPast = history.past.slice(0, -1);
  const nextFuture = [currentWebsite, ...history.future].slice(0, MAX_HISTORY_SIZE);

  return {
    website: previous,
    history: {
      past: nextPast,
      future: nextFuture,
      lastCommitTimestamp: 0,
      lastCommitGroupKey: null,
    },
  };
}

export function performRedo(
  history: HistoryState,
  currentWebsite: Website
): { website: Website; history: HistoryState } | null {
  if (history.future.length === 0) return null;

  const next = history.future[0];
  const nextFuture = history.future.slice(1);
  const nextPast = [...history.past, currentWebsite].slice(-MAX_HISTORY_SIZE);

  return {
    website: next,
    history: {
      past: nextPast,
      future: nextFuture,
      lastCommitTimestamp: 0,
      lastCommitGroupKey: null,
    },
  };
}
