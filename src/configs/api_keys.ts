// Query keys for every tenant-scoped read. The active company and the role come first so that a
// cached list can never be shown to another company or role (see .ai/rules/multi-tenancy.md).
export type TApiKeyScope = {
  companyId: string;
  role: string;
};

type TParams = Record<string, string | number | boolean | undefined>;

export function createApiKeys(scope: TApiKeyScope) {
  const root = ["tenant", scope.companyId, scope.role] as const;

  return {
    root,
    list: (resource: string, params?: TParams) =>
      [...root, resource, "list", params ?? {}] as const,
    detail: (resource: string, id: string) => [...root, resource, "detail", id] as const,
    custom: (resource: string, ...parts: Array<string | number | TParams>) =>
      [...root, resource, ...parts] as const,
  };
}

// The session is read before the active company is known, so its key has no tenant part.
export const sessionKey = ["session", "me"] as const;
