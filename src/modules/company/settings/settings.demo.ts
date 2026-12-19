import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import {
  defaultExpiringSoonDays,
  type TApprovalLimit,
  type TCompanyDetails,
  type TSubscription,
} from "./settings.types";

// DEMO DATA: no backend contract exists for settings yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production.
export const demoCompanyDetails: TCompanyDetails = {
  name: placeholderSession.companies[0].name,
  address: "House 24, Road 7, Mirpur",
  city: "Dhaka",
  phone: "01700000001",
  email: "accounts@citytraders.example",
};

export const demoExpiringSoonDays = defaultExpiringSoonDays;

// People and limits match the employees demo.
export const demoApprovalLimits: TApprovalLimit[] = [
  {
    id: "e-001",
    name: "Imran Hossain",
    warehouse: "Dhaka Main Warehouse",
    canApprove: true,
    limit: 100000,
  },
  {
    id: "e-003",
    name: "Salma Begum",
    warehouse: "Chattogram Warehouse",
    canApprove: true,
    limit: 50000,
  },
  {
    id: "e-002",
    name: "Rafiq Ahmed",
    warehouse: "Chattogram Warehouse",
    canApprove: false,
    limit: 0,
  },
  {
    id: "e-004",
    name: "Tanvir Alam",
    warehouse: "Sylhet Warehouse",
    canApprove: false,
    limit: 0,
  },
];

export const demoSubscription: TSubscription = {
  status: "active",
  planId: "business",
  endsAt: "2027-01-01",
};
