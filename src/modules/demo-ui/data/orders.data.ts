import type { TStatusTone } from "../kit/Status";

// The status names of docs/PRD.md, with the tone each one gets on screen.
export const orderStatuses = {
  Draft: "neutral",
  "Waiting for approval": "waiting",
  Approved: "progress",
  Accepted: "progress",
  Declined: "problem",
  "Partly received": "progress",
  Received: "done",
  Cancelled: "stopped",
} satisfies Record<string, TStatusTone>;

export type TOrderStatus = keyof typeof orderStatuses;
export type TOrder = {
  id: string;
  supplier: string;
  warehouse: string;
  status: TOrderStatus;
  // Null until the supplier gives a date.
  arrives: string | null;
  total: number;
};

export const orders: TOrder[] = [
  {
    id: "PO-2048",
    supplier: "Meghna Beverages",
    warehouse: "Dhaka",
    status: "Draft",
    arrives: null,
    total: 48600,
  },
  {
    id: "PO-2047",
    supplier: "Padma Foods",
    warehouse: "Dhaka",
    status: "Waiting for approval",
    arrives: null,
    total: 126000,
  },
  {
    id: "PO-2046",
    supplier: "Jamuna Consumer Products and Distribution Limited",
    warehouse: "Chattogram",
    status: "Waiting for approval",
    arrives: null,
    total: 73250,
  },
  {
    id: "PO-2045",
    supplier: "Sylhet Tea House",
    warehouse: "Dhaka",
    status: "Approved",
    arrives: null,
    total: 21360,
  },
  {
    id: "PO-2044",
    supplier: "Meghna Beverages",
    warehouse: "Chattogram",
    status: "Accepted",
    arrives: "2026-12-28",
    total: 91800,
  },
  {
    id: "PO-2043",
    supplier: "Karim Soap Works",
    warehouse: "Dhaka",
    status: "Declined",
    arrives: null,
    total: 16800,
  },
  {
    id: "PO-2042",
    supplier: "Padma Foods",
    warehouse: "Dhaka",
    status: "Accepted",
    arrives: "2026-12-27",
    total: 54000,
  },
  {
    id: "PO-2041",
    supplier: "Surma Rice Mill",
    warehouse: "Dhaka",
    status: "Partly received",
    arrives: "2026-12-23",
    total: 201000,
  },
  {
    id: "PO-2040",
    supplier: "Sylhet Tea House",
    warehouse: "Chattogram",
    status: "Received",
    arrives: "2026-12-20",
    total: 35600,
  },
  {
    id: "PO-2039",
    supplier: "Meghna Beverages",
    warehouse: "Dhaka",
    status: "Received",
    arrives: "2026-12-18",
    total: 62400,
  },
  {
    id: "PO-2038",
    supplier: "Karim Soap Works",
    warehouse: "Chattogram",
    status: "Received",
    arrives: "2026-12-17",
    total: 12600,
  },
  {
    id: "PO-2037",
    supplier: "Surma Rice Mill",
    warehouse: "Dhaka",
    status: "Cancelled",
    arrives: null,
    total: 88000,
  },
  {
    id: "PO-2036",
    supplier: "Padma Foods",
    warehouse: "Dhaka",
    status: "Received",
    arrives: "2026-12-14",
    total: 47300,
  },
  {
    id: "PO-2035",
    supplier: "Sylhet Tea House",
    warehouse: "Dhaka",
    status: "Received",
    arrives: "2026-12-12",
    total: 28480,
  },
];
