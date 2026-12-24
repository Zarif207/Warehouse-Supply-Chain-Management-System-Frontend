"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { askPreset, askQuestion, getAssistant, getAssistantHistory } from "./assistant.service";

function useAssistantKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useAssistant(enabled: boolean) {
  const keys = useAssistantKeys();
  return useQuery({
    queryKey: keys.custom("assistant"),
    queryFn: ({ signal }) => getAssistant(signal),
    enabled,
  });
}

export function useAssistantHistory(enabled: boolean) {
  const keys = useAssistantKeys();
  return useQuery({
    queryKey: keys.custom("assistant", "history"),
    queryFn: ({ signal }) => getAssistantHistory(signal),
    enabled,
  });
}

// An answer changes the allowance left today and adds a row to the history.
function useRefresh() {
  const queryClient = useQueryClient();
  const keys = useAssistantKeys();
  return () => queryClient.invalidateQueries({ queryKey: keys.custom("assistant") });
}

export function useAskPreset() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: (preset: string) => askPreset(preset), onSettled: refresh });
}

export function useAskQuestion() {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (question: string) => askQuestion(question),
    onSettled: refresh,
  });
}
