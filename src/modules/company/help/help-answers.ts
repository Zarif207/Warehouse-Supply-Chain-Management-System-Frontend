import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import type { THelpAnswer } from "./help.types";

type TRoleAnswer = THelpAnswer & { roles: TWorkspaceRole[] };

const ALL: TWorkspaceRole[] = ["owner", "manager", "staff"];
const MANAGEMENT: TWorkspaceRole[] = ["owner", "manager"];

// Short answers written from docs/PRD.md. A user sees only answers about work their role can do.
const helpAnswers: TRoleAnswer[] = [
  {
    id: "create-po",
    question: "How do I create a purchase order?",
    answer:
      "Open Purchase orders and press New purchase order. Choose the supplier and warehouse, add the products and save. The order starts as a draft. A manager can approve it up to the amount the owner allows; above that, the owner approves it.",
    roles: MANAGEMENT,
  },
  {
    id: "receive",
    question: "How do I receive goods that just arrived?",
    answer:
      "Open Receiving and choose the order. Count the good and the damaged pieces. Damaged pieces go to quarantine. Good pieces can be sold only after someone puts them on a shelf.",
    roles: ALL,
  },
  {
    id: "pick",
    question: "Why is my scan rejected when I pick an order?",
    answer:
      "Scan the shelf label first and then the product. The scan is rejected when the shelf, the product or the batch is not the one in the task. Goods that expire first must leave first, so the task always names the batch.",
    roles: ALL,
  },
  {
    id: "delivery-code",
    question: "What do I do when the delivery code does not work?",
    answer:
      "Ask the shop to read the six numbers again. After five wrong codes the delivery is locked, and only a manager can finish it by writing a reason.",
    roles: ALL,
  },
  {
    id: "dues",
    question: "How do I record money a shop paid?",
    answer:
      "Open Shops & dues, choose the shop and record the payment. The money goes to the oldest unpaid order unless you choose another one. Money collected by staff counts after a manager confirms it.",
    roles: MANAGEMENT,
  },
  {
    id: "opening",
    question: "How do I enter the goods I already had?",
    answer:
      "Open Opening stock. Enter the goods on your shelves, what shops owe you and what you owe suppliers. Check the list and save it as Opening.",
    roles: MANAGEMENT,
  },
  {
    id: "invite",
    question: "How do I add an employee?",
    answer:
      "Open Employees and press Invite employee. Write the email address, choose the role and the warehouses. The invitation works for 7 days.",
    roles: ["owner"],
  },
  {
    id: "wrong-stock",
    question: "The number on the shelf is different from the screen. What now?",
    answer:
      "Count the shelf under Stock counts and save the number you found. The stock changes after a manager approves the difference.",
    roles: ALL,
  },
];

export function getHelpAnswers(role: TWorkspaceRole): THelpAnswer[] {
  return helpAnswers.filter((item) => item.roles.includes(role));
}
