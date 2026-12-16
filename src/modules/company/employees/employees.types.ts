export type TEmployeeRole = "manager" | "staff";
export type TEmployeeStatus = "active" | "invited" | "inactive";

// What the owner controls for one person: role, warehouses and the extra permissions.
export type TAccess = {
  role: TEmployeeRole;
  warehouseIds: string[];
  // An SR is a staff member with this permission turned on.
  takeSalesOrders: boolean;
  // A manager with this permission approves purchase orders up to approvalLimit.
  approvePurchaseOrders: boolean;
  // BDT. Used only when approvePurchaseOrders is on.
  approvalLimit: number;
};

export type TEmployee = TAccess & {
  id: string;
  name: string;
  email: string;
  status: TEmployeeStatus;
  // ISO date. An invitation works for 7 days. Null once the person has joined.
  invitationExpiresAt: string | null;
  // Short text such as "Now" or "12 min ago".
  lastActive: string;
  openTasks: number;
  // BDT collected from shops and not yet handed in.
  uncollectedCash: number;
};

export type TInviteValues = TAccess & {
  name: string;
  email: string;
};

export type TWarehouseOption = {
  id: string;
  name: string;
};

export const invitationValidDays = 7;
