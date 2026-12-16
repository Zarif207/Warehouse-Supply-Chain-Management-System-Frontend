export type THealthStatus = "operational" | "degraded";

export type THealthCheck = {
  id: string;
  name: string;
  status: THealthStatus;
  detail: string;
};
