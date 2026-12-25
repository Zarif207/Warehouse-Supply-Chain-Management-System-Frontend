import type { TMultipageModalState } from "../types";

type TMultipageModalAction =
  | { type: "OPEN"; pageId: string; payload?: unknown }
  // `rootPageId` is the first page of a modal opened with the `open` prop. It is not in the history
  // yet, so the first step adds it and Back can return to it.
  | { type: "GO_TO"; pageId: string; payload?: unknown; rootPageId: string | null }
  | { type: "GO_BACK" }
  | { type: "CLOSE" };

export const closedState: TMultipageModalState = { history: [], direction: "idle", payloads: {} };

export function multipageModalReducer(
  state: TMultipageModalState,
  action: TMultipageModalAction,
): TMultipageModalState {
  switch (action.type) {
    case "OPEN":
      return {
        history: [action.pageId],
        direction: "idle",
        payloads: withPayload({}, action.pageId, action.payload),
      };

    case "GO_TO": {
      const history =
        state.history.length === 0 && action.rootPageId !== null
          ? [action.rootPageId]
          : state.history;
      const payloads = withPayload(state.payloads, action.pageId, action.payload);
      // Already there: take the new payload, but do not add the page twice.
      if (history.at(-1) === action.pageId) return { ...state, history, payloads };
      return {
        history: [...history, action.pageId],
        direction: history.length === 0 ? "idle" : "forward",
        payloads,
      };
    }

    case "GO_BACK":
      if (state.history.length <= 1) return closedState;
      return { ...state, history: state.history.slice(0, -1), direction: "backward" };

    case "CLOSE":
      return closedState;
  }
}

function withPayload(payloads: Record<string, unknown>, pageId: string, payload: unknown) {
  return payload === undefined ? payloads : { ...payloads, [pageId]: payload };
}
