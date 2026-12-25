# Spec planning index

Screens chosen for OpenSpec planning. Refer to a screen as `module.screen`, for example `8.1 option 2`.
Click a name to open its drawings. Every screen is chosen. The last five open questions were answered on 2026-12-25 and are written into the rows below.
Plans: each module names its OpenSpec change; the full plan of a screen is in `openspec/changes/<change>/screens/`. What to build first: [priority-plan.md](../priority-plan.md). Missing endpoints: [missing-apis.md](../missing-apis.md). UI patterns: [ui-references.md](../ui-references.md).
A chosen drawing decides layout and content. Buttons and inputs stay rounded pills, as the owner asked earlier.
Colour: the drawings mix black and the primary colour. Main actions use the primary colour token, also where a drawing shows them black. Black stays for selected items (menu row, tab, chip, chosen card).
Surface: no title, description, field, button or action sits directly on the grey page. It sits on a panel, usually white. Page content is at most 1400px wide. All UI rules: `docs/design/ui-corrections.md`.

## 1. Shared layout

OpenSpec change: `integrate-session-and-company`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 1.1 | [App shell](../../../design-reference/draft/_shell/00-app-shell/sheet.png) | SHELL-0 | 8 | 2. Dark rail and a section panel |  |
| 1.2 | [Data table](../../../design-reference/draft/_shell/01-data-table/sheet.png) | SHELL-1 | 6 | 1. Card table with chips |  |
| 1.3 | [Form](../../../design-reference/draft/_shell/02-form/sheet.png) | SHELL-2 | 6 | 3. Dialog and 4. Side panel | A form opens over the page it came from, as a dialog or a side panel, never as a new page. |
| 1.4 | [Empty, loading, error and not allowed](../../../design-reference/draft/_shell/03-states/sheet.png) | SHELL-3 | 6 | 1. Centred and friendly | Use for empty, loading skeletons, error, not allowed and not found. |

## 2. Sign up and log in

OpenSpec change: `integrate-session-and-company`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 2.1 | [Sign up](../../../design-reference/draft/01-company/01-register/sheet.png) | CO-01 | 4 | 3. Warehouse picture and live rules | All inputs and buttons rounded. Remove the "© 2026 StockFlow" line. Move "Already have an account? Log in" from the top to the bottom. |
| 2.2 | [Verify email](../../../design-reference/draft/01-company/02-verify-email/sheet.png) | CO-02 | 4 | 2. The address in a box | Remove the floating cards around the box ("Account created", "Next: your company"). |
| 2.3 | [Log in](../../../design-reference/draft/01-company/03-log-in/sheet.png) | CO-03 | 4 | 1. Plain form beside the yard ("Welcome back") |  |
| 2.4 | [Forgot password](../../../design-reference/draft/01-company/04-forgot-password/sheet.png) | CO-04 | 4 | 1. One field beside the yard |  |
| 2.5 | [Reset password](../../../design-reference/draft/01-company/05-reset-password/sheet.png) | CO-05 | 4 | 3. Rules that tick, with an error |  |
| 2.6 | [Choose a workspace](../../../design-reference/draft/01-company/09-choose-workspace/sheet.png) | CO-09 | 4 | 4. A menu, not a page | Switching company is a menu, not a separate page. |
| 2.7 | [Accept an invitation](../../../design-reference/draft/01-company/13-accept-invitation/sheet.png) | CO-13 | 4 | 3. Ask first, then split |  |

## 3. Company setup

OpenSpec change: `integrate-session-and-company`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 3.1 | [Create company](../../../design-reference/draft/01-company/06-create-company/sheet.png) | CO-06 | 4 | 3. The trial on a dark panel |  |
| 3.2 | [Set up the first warehouse](../../../design-reference/draft/01-company/07-first-warehouse/sheet.png) | CO-07 | 4 | 3. Pick a size |  |
| 3.3 | [Trial started and setup checklist](../../../design-reference/draft/01-company/08-trial-started/sheet.png) | CO-08 | 4 | 1. Five-step checklist |  |
| 3.4 | [Opening stock and dues](../../../design-reference/draft/01-company/17-opening-balances/sheet.png) | CO-17 | 4 | 4. Three lists, three totals |  |

## 4. Team and access

OpenSpec change: `integrate-workspace-insights-api`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 4.1 | [Team members](../../../design-reference/draft/01-company/10-team-members/sheet.png) | CO-10 | 4 | 3. List and profile |  |
| 4.2 | [Invite a team member](../../../design-reference/draft/01-company/11-invite-member/sheet.png) | CO-11 | 4 | 1. One dialog | Opens as a dialog. |
| 4.3 | [Invitation link and resend](../../../design-reference/draft/01-company/12-invitation-link/sheet.png) | CO-12 | 4 | 1. Success dialog with the link | Opens as a dialog. Polish it again; do not copy the drawing as it is. |
| 4.4 | [Member access and roles](../../../design-reference/draft/01-company/14-member-access/sheet.png) | CO-14 | 4 | 1. Side panel on the team list | Opens as a drawer. |

## 5. Settings, plan and help

OpenSpec change: `integrate-workspace-insights-api`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 5.1 | [Company settings](../../../design-reference/draft/01-company/15-company-settings/sheet.png) | CO-15 | 4 | 1. Label left, fields right |  |
| 5.2 | [Plan and trial](../../../design-reference/draft/01-company/16-plan-and-trial/sheet.png) | CO-16 | 4 | 4. The 30 days as a calendar | Combine two options: the overview banner at the top comes from option 2 (One clear answer), the body below it from option 4. |
| 5.3 | [Help and report a problem](../../../design-reference/draft/01-company/18-help/sheet.png) | CO-18 | 4 | 3. Panel on the page you are on | Opens as a drawer on the page the person is on. |

## 6. Warehouses and shelves

OpenSpec change: `integrate-master-data-api`, `add-warehouse-map-and-scanner`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 6.1 | [Warehouses](../../../design-reference/draft/02-warehouse-manager/01-warehouses/sheet.png) | WM-01 | 4 | 1. Two large cards |  |
| 6.2 | [New warehouse](../../../design-reference/draft/02-warehouse-manager/02-new-warehouse/sheet.png) | WM-02 | 4 | 3. Side panel with what comes next | Opens as a drawer. |
| 6.3 | [Warehouse detail](../../../design-reference/draft/02-warehouse-manager/03-warehouse-detail/sheet.png) | WM-03 | 4 | 2. The whole floor in numbers | Combine two options: the banner at the top comes from option 4 (What needs you here), the data below it from option 2. |
| 6.4 | [Zones, racks and shelves](../../../design-reference/draft/02-warehouse-manager/04-zones-racks-shelves/sheet.png) | WM-04 | 4 | 2. Placed on the floor |  |
| 6.5 | [Warehouse map](../../../design-reference/draft/02-warehouse-manager/05-warehouse-map/sheet.png) | WM-05 | 4 | 4. How full, as a heat map |  |

## 7. Products

OpenSpec change: `integrate-master-data-api`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 7.1 | [Product catalog](../../../design-reference/draft/02-warehouse-manager/06-products/sheet.png) | WM-06 | 4 | 2. Picture grid | No "Show more" button. The next products load by themselves while scrolling (infinite scroll). |
| 7.2 | [New product](../../../design-reference/draft/02-warehouse-manager/07-new-product/sheet.png) | WM-07 | 4 | 4. Side panel | Opens as a drawer from the right side |
| 7.3 | [Product detail](../../../design-reference/draft/02-warehouse-manager/08-product-detail/sheet.png) | WM-08 | 4 | 3. Stock over time |  |

## 8. Suppliers

OpenSpec change: `integrate-master-data-api`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 8.1 | [Suppliers](../../../design-reference/draft/04-suppliers/01-suppliers/sheet.png) | SU-01 | 4 | 3. Cards |  |
| 8.2 | [New supplier](../../../design-reference/draft/04-suppliers/02-new-supplier/sheet.png) | SU-02 | 4 | 3. Quick panel | Opens as a drawer from the right side |
| 8.3 | [Supplier detail](../../../design-reference/draft/04-suppliers/03-supplier-detail/sheet.png) | SU-03 | 4 | 3. Promises on a time line |  |
| 8.4 | [Invite a supplier to the portal](../../../design-reference/draft/04-suppliers/04-invite-supplier/sheet.png) | SU-04 | 4 | 1. Small dialog | Opens as a multi-page modal (MultipageModal) |

## 9. Shops

OpenSpec change: `integrate-master-data-api`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 9.1 | [Shops and dues](../../../design-reference/draft/05-shops/01-shops/sheet.png) | SH-01 | 4 | 3. Credit rings |  |
| 9.2 | [New shop](../../../design-reference/draft/05-shops/02-new-shop/sheet.png) | SH-02 | 4 | 2. Shop front | Not a page: "New shop" on the shop list opens a drawer from the right side. The shop front drawing (Karim Store) sits at the top of the drawer, the form fields below it. |
| 9.3 | [Shop detail](../../../design-reference/draft/05-shops/03-shop-detail/sheet.png) | SH-03 | 4 | 2. Shop front |  |
| 9.4 | [Credit limit and payment days](../../../design-reference/draft/05-shops/04-credit-terms/sheet.png) | SH-04 | 4 | 4. Days on a calendar |  |

## 10. Purchase orders

OpenSpec change: `integrate-stock-and-purchasing-api`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 10.1 | [Purchase orders](../../../design-reference/draft/02-warehouse-manager/09-purchase-orders/sheet.png) | WM-09 | 4 | 2. Board | Board view is the main view. Keep a list view too, with a switch between them; the list follows option 1 (table with status tabs). |
| 10.2 | [New purchase order](../../../design-reference/draft/02-warehouse-manager/10-new-purchase-order/sheet.png) | WM-10 | 4 | 2. Shop from the supplier |  |
| 10.3 | [Purchase order draft: send for approval](../../../design-reference/draft/02-warehouse-manager/11-send-for-approval/sheet.png) | WM-11 | 4 | 2. Short question | Opens as a modal |
| 10.4 | [Approve or send back](../../../design-reference/draft/02-warehouse-manager/12-approve-or-send-back/sheet.png) | WM-12 | 4 | 4. A decision with a reason |  |
| 10.5 | [Record the supplier’s answer](../../../design-reference/draft/02-warehouse-manager/13-phone-answer/sheet.png) | WM-13 | 4 | 2. Call sheet | Opens as a drawer |
| 10.6 | [Follow a purchase order and close it](../../../design-reference/draft/02-warehouse-manager/14-follow-and-close/sheet.png) | WM-14 | 4 | 4. Closing it |  |

## 11. Receiving and putaway

OpenSpec change: `integrate-stock-and-purchasing-api`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 11.1 | [Arrivals](../../../design-reference/draft/03-warehouse-staff/03-arrivals/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/03-arrivals/sheet-mobile.png) | WS-03 | 4 | 4. List and contents | Same option on the phone |
| 11.2 | [Count a delivery](../../../design-reference/draft/03-warehouse-staff/04-count-delivery/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/04-count-delivery/sheet-mobile.png) | WS-04 | 4 | 2. Number pad |  |
| 11.3 | [Quality check: batch, expiry, damage](../../../design-reference/draft/03-warehouse-staff/05-quality-check/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/05-quality-check/sheet-mobile.png) | WS-05 | 4 | 3. Mark the pieces |  |
| 11.4 | [Goods receipt](../../../design-reference/draft/03-warehouse-staff/06-receipt-saved/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/06-receipt-saved/sheet-mobile.png) | WS-06 | 4 | 2. Paper receipt |  |
| 11.5 | [Waiting for a shelf](../../../design-reference/draft/03-warehouse-staff/07-putaway-queue/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/07-putaway-queue/sheet-mobile.png) | WS-07 | 4 | 2. Shelf signs |  |
| 11.6 | [Put goods on a shelf](../../../design-reference/draft/03-warehouse-staff/08-put-on-shelf/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/08-put-on-shelf/sheet-mobile.png) | WS-08 | 4 | 1. Three steps | Opens over the "Put on shelf" list as a drawer, never a new page |

## 12. Stock, batches and reorder

OpenSpec change: `integrate-stock-and-purchasing-api`, `add-batches-and-reorder-planner`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 12.1 | [Inventory](../../../design-reference/draft/02-warehouse-manager/17-inventory/sheet.png) | WM-17 | 4 | 3. List and detail |  |
| 12.2 | [Stock of one product by shelf and batch](../../../design-reference/draft/02-warehouse-manager/18-stock-by-shelf/sheet.png) | WM-18 | 4 | 2. On the floor plan |  |
| 12.3 | [Stock movements](../../../design-reference/draft/02-warehouse-manager/19-stock-movements/sheet.png) | WM-19 | 4 | 3. From and to |  |
| 12.4 | [Batches and expiry](../../../design-reference/draft/02-warehouse-manager/20-batches/sheet.png) | WM-20 | 4 | 4. Money at risk |  |
| 12.5 | [Batch detail and recall](../../../design-reference/draft/02-warehouse-manager/21-batch-recall/sheet.png) | WM-21 | 4 | 1. Where it is now and 4. The moment before | Option 1 is the page. Option 4 is the dialog that opens on it before a batch is blocked. |
| 12.6 | [Reorder planner](../../../design-reference/draft/02-warehouse-manager/23-reorder-planner/sheet.png) | WM-23 | 4 | 3. Days left as bars |  |

## 13. Sales orders

OpenSpec change: `integrate-sales-fulfillment-api`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 13.1 | [Sales orders](../../../design-reference/draft/05-shops/05-sales-orders/sheet.png) | SH-05 | 4 | 4. The way of an order |  |
| 13.2 | [New sales order](../../../design-reference/draft/05-shops/06-new-sales-order/sheet.png) | SH-06 | 4 | 4. One product at a time |  |
| 13.3 | [Pending sales order](../../../design-reference/draft/05-shops/07-pending-order/sheet.png) | SH-07 | 4 | 2. Where it stands |  |
| 13.4 | [Confirm and reserve stock](../../../design-reference/draft/05-shops/08-confirm-and-reserve/sheet.png) | SH-08 | 4 | 2. On the shelf |  |
| 13.5 | [Delivered order](../../../design-reference/draft/05-shops/11-delivered-order/sheet.png) | SH-11 | 4 | 2. On the map |  |

## 14. Invoices and payments

OpenSpec change: `integrate-sales-fulfillment-api`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 14.1 | [Invoices](../../../design-reference/draft/05-shops/09-invoices/sheet.png) | SH-09 | 4 | 2. Paper wall | The "Invoices by day" chart from option 4 sits at the top of the list page, the paper wall below it. Opening an invoice leads to 14.2. |
| 14.2 | [Invoice](../../../design-reference/draft/05-shops/10-invoice/sheet.png) | SH-10 | 4 | 4. The money first | Layout of 14.1 option 3: the invoice list on the left, the opened invoice on the right. The opened invoice follows 14.2 option 4. No chart here; the chart sits on the list page (14.1). |
| 14.3 | [Record a payment and split it](../../../design-reference/draft/05-shops/12-record-payment/sheet.png) | SH-12 | 4 | 2. Filling the orders |  |
| 14.4 | [Shop ledger: bills and payments](../../../design-reference/draft/05-shops/13-shop-ledger/sheet.png) | SH-13 | 4 | 4. Order by order |  |

## 15. Picking, packing and delivery

OpenSpec change: `integrate-sales-fulfillment-api`, `add-warehouse-map-and-scanner`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 15.1 | [Scan](../../../design-reference/draft/03-warehouse-staff/09-scan/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/09-scan/sheet-mobile.png) | WS-09 | 4 | 2. Camera and card |  |
| 15.2 | [Orders to pick](../../../design-reference/draft/03-warehouse-staff/10-pick-lists/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/10-pick-lists/sheet-mobile.png) | WS-10 | 4 | 3. One suggestion |  |
| 15.3 | [Pick an order](../../../design-reference/draft/03-warehouse-staff/11-pick-order/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/11-pick-order/sheet-mobile.png) | WS-11 | 4 | 4. In front of the rack |  |
| 15.4 | [Pack an order](../../../design-reference/draft/03-warehouse-staff/12-pack-order/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/12-pack-order/sheet-mobile.png) | WS-12 | 4 | 3. Scan every piece |  |
| 15.5 | [Assign a delivery](../../../design-reference/draft/03-warehouse-staff/13-assign-delivery/sheet.png) | WS-13 | 4 | 4. Map |  |
| 15.6 | [Dispatch](../../../design-reference/draft/03-warehouse-staff/14-dispatch/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/14-dispatch/sheet-mobile.png) | WS-14 | 4 | 4. Map |  |
| 15.7 | [Send the goods out](../../../design-reference/draft/03-warehouse-staff/15-send-out/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/15-send-out/sheet-mobile.png) | WS-15 | 4 | 3. Load the van |  |
| 15.8 | [Complete a delivery and take payment](../../../design-reference/draft/03-warehouse-staff/16-complete-delivery/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/16-complete-delivery/sheet-mobile.png) | WS-16 | 4 | 4. On the invoice |  |
| 15.9 | [Failed delivery and new attempt](../../../design-reference/draft/03-warehouse-staff/17-failed-delivery/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/17-failed-delivery/sheet-mobile.png) | WS-17 | 4 | 4. Side panel | Opens as a drawer |

## 16. Transfers, counts and returns

OpenSpec change: `integrate-transfers-and-counts-api`, `integrate-sales-fulfillment-api`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 16.1 | [Transfers between warehouses](../../../design-reference/draft/02-warehouse-manager/22-transfers/sheet.png) | WM-22 | 4 | 4. A good idea first |  |
| 16.2 | [Stock counts and adjustments](../../../design-reference/draft/03-warehouse-staff/18-stock-counts/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/18-stock-counts/sheet-mobile.png) | WS-18 | 4 | 2. Shelf by shelf |  |
| 16.3 | [Returns and quarantine](../../../design-reference/draft/03-warehouse-staff/19-returns-quarantine/sheet.png) | WS-19 | 4 | 2. One by one |  |

## 17. Dashboards, tasks and reports

OpenSpec change: `integrate-workspace-insights-api`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 17.1 | [Owner dashboard](../../../design-reference/draft/02-warehouse-manager/15-owner-dashboard/sheet.png) | WM-15 | 4 | 1. Totals, chart, waiting | Dark banner from option 3 on top (stock value and warehouse drawing). The data below follows option 1. |
| 17.2 | [Manager dashboard](../../../design-reference/draft/02-warehouse-manager/16-manager-dashboard/sheet.png) | WM-16 | 4 | Same structure as 17.1 | Follow the owner dashboard (17.1): the banner on top and the same sections, filled with the data of the manager and their own warehouse |
| 17.3 | [Staff home](../../../design-reference/draft/03-warehouse-staff/01-staff-home/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/01-staff-home/sheet-mobile.png) | WS-01 | 4 | 1. Do this next |  |
| 17.4 | [My tasks](../../../design-reference/draft/03-warehouse-staff/02-my-tasks/sheet.png) · [phone](../../../design-reference/draft/03-warehouse-staff/02-my-tasks/sheet-mobile.png) | WS-02 | 4 | 2. Three columns | Cards can be dragged and dropped with a smooth motion, only inside their own column. |
| 17.5 | [Alerts](../../../design-reference/draft/02-warehouse-manager/24-alerts/sheet.png) | WM-24 | 4 | 2. Now, this week, later |  |
| 17.6 | [Reports](../../../design-reference/draft/02-warehouse-manager/25-reports/sheet.png) | WM-25 | 4 | 1. One page of charts |  |
| 17.7 | [Activity history](../../../design-reference/draft/02-warehouse-manager/26-activity/sheet.png) | WM-26 | 4 | 1. Sentences |  |
| 17.8 | [AI assistant](../../../design-reference/draft/02-warehouse-manager/27-ai-assistant/sheet.png) | WM-27 | 4 | 3. Beside the work |  |

## 18. Supplier portal

OpenSpec change: `integrate-platform-and-portal-api`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 18.1 | [Supplier accepts the invitation](../../../design-reference/draft/04-suppliers/05-accept-portal-invitation/sheet.png) | SU-05 | 4 | 1. Log in and accept |  |
| 18.2 | [Portal home and company picker](../../../design-reference/draft/04-suppliers/06-portal-dashboard/sheet.png) | SU-06 | 4 | 1. Numbers and the open question |  |
| 18.3 | [Portal: purchase orders](../../../design-reference/draft/04-suppliers/07-portal-orders/sheet.png) | SU-07 | 4 | 2. Where each order is |  |
| 18.4 | [Portal: accept or decline an order](../../../design-reference/draft/04-suppliers/08-answer-order/sheet.png) | SU-08 | 4 | 2. Yes or no |  |
| 18.5 | [Portal: what arrived](../../../design-reference/draft/04-suppliers/09-order-result/sheet.png) | SU-09 | 4 | 4. The receipt |  |
| 18.6 | [Portal: money owed and payments](../../../design-reference/draft/04-suppliers/10-portal-payments/sheet.png) | SU-10 | 4 | 2. One large number |  |

## 19. StockFlow admin

OpenSpec change: `integrate-platform-and-portal-api`, `add-platform-problem-reports`

| No. | Screen | ID | Options | Choice | Instruction |
|---|---|---|---|---|---|
| 19.1 | [Platform dashboard](../../../design-reference/draft/06-platform-admin/01-platform-dashboard/sheet.png) | PA-01 | 4 | 4. The street | White background instead of the coloured one. Keep the house drawings: one card per company with its house. Above the cards, an overview with totals and a chart, so the page works as a dashboard to monitor companies. |
| 19.2 | [Companies](../../../design-reference/draft/06-platform-admin/02-companies/sheet.png) | PA-02 | 4 | 4. Room in the plan |  |
| 19.3 | [Company detail: suspend or reactivate](../../../design-reference/draft/06-platform-admin/03-suspend-company/sheet.png) | PA-03 | 4 | 2. Careful window |  |
| 19.4 | [Plans](../../../design-reference/draft/06-platform-admin/04-plans/sheet.png) | PA-04 | 4 | 2. Side by side |  |
| 19.5 | [Subscriptions and trials](../../../design-reference/draft/06-platform-admin/05-subscriptions/sheet.png) | PA-05 | 4 | 2. Time line |  |
| 19.6 | [Problem reports](../../../design-reference/draft/06-platform-admin/06-problem-reports/sheet.png) | PA-06 | 4 | 4. The open one first |  |
| 19.7 | [Problem report detail](../../../design-reference/draft/06-platform-admin/07-problem-report/sheet.png) | PA-07 | 4 | 2. Large picture |  |
| 19.8 | [System health and trial length](../../../design-reference/draft/06-platform-admin/08-health-and-settings/sheet.png) | PA-08 | 4 | 2. One clear answer |  |
