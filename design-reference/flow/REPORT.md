# StockFlow locked design build report

## Receive and put on a shelf

The seven screens were present in the starting branch. Reviewed their specs, locked desktop references and relevant implementation files. The browser was unavailable in this cloud environment (Chromium executable missing and the cloud browser could not reach the local preview). No desktop or phone match, interaction or screenshot is claimed. Existing sample records are the only permitted test data.

| Screen | State | Files / checks | What remains |
|---|---|---|---|
| 11.1 Arrivals | built | ArrivalDetail, ArrivalList, ArrivalBanner; restored soft fact and footer dividers; title stays inside the white card per blueprint | Desktop and phone visual comparison; no screenshot |
| 11.2 Count a delivery | built | CountFlow, CountStep, BatchFields, DeliveryBanner source present | Desktop and phone visual comparison; no screenshot |
| 11.3 Check the quality | built | QualityStep, QualityBanner source present; damaged-piece and batch handling retained | Desktop and phone visual comparison; no screenshot |
| 11.4 Goods receipt | built | ReceiptStep, ReceiptPaper, CountFlow source present | Desktop and phone visual comparison, fixture POST; no screenshot |
| 11.5 Waiting for a shelf | built | PutawayHomeLayout, WaitingBanner, TaskCard, FindProductDrawer source present | Desktop and phone visual comparison and camera state; no screenshot |
| 11.6 Put goods on a shelf | built | PutAwayDrawer, SavedView, RackDrawing, ShelfChoices source present | Desktop and phone visual comparison and fixture save; other shelf contents remain unknown per spec; no screenshot |
| 18.5 Supplier: what arrived | built | OrderReceipt, ReceivedProduct, ReceiptFacts, ReceiptSums, ReceiptPaper source present | Desktop and phone visual comparison; no screenshot; damage note absent per API spec |

Backend: direct clone requested credentials; connected GitHub returned 404 for the specified backend branch's AGENTS.md. Backend-required changes remain pending until their specifications are reached.


Group checks: `npx next typegen`, `npx tsc --noEmit`, `npx eslint src/modules/company/receiving/sections/ArrivalDetail.tsx`, and `node design-reference/check-rules.mjs` on receiving and receipt sections passed. Production build passed (72 generated pages). Direct Git push requires credentials; connected GitHub tree and contents writes both failed HTTP 403. The group is committed locally only.

## Shared pieces

| Screen | State | Files / checks | What remains |
|---|---|---|---|
| Sidebar (1.1) | built | workspace-nav.ts; added the missing Buying and Stock links in the locked order; existing role restrictions retained, new entries follow page rules | Desktop and phone browser verification; no screenshot |
| 1.2 Data table | built | ui/table.tsx; white rounded surface and light header/row lines; existing StatusPill chips and semantic table controls remain; FilterChips, UnderlineTabs and DataTable selection now use soft pink | Desktop and phone browser verification; no screenshot |
| 1.3 Form | built | MultipageModal.tsx; removed internal scroll box, placed scrolling on full-viewport overlay, aligned actions right; shared Drawer and Dialog remain | Desktop and phone browser verification; no screenshot |
| 1.4 Empty, loading, error and not allowed | built | EmptyState.tsx shared StateFrame, reused by ErrorState and AccessDenied; centred white surfaces with soft pink state mark; existing shape-matched skeletons retained | Desktop and phone browser verification; no screenshot |

Group checks: type check, changed-file ESLint, and design rules passed. Production build passed (72 generated pages). Push remains unavailable because the connected GitHub integration cannot write this repository.

## A. Purchase order and supplier answer (in progress)

| Screen | State | Files / checks | What remains |
|---|---|---|---|
| 10.1 Purchase orders list | built | OrderBoard, OrderList, PurchaseOrdersHomeLayout, OrderDecisionModal, DataTable; road and status tracks, list tabs, actual counts, waiting row actions with existing approval permissions; type check, lint, rules passed | No browser or screenshot. The existing list contract has only lineCount, no product names or pack details; no backend change permitted here. |
| 10.2 New purchase order | built | OrderForm, ProductShelf, OrderBasket, SupplierDrawer; shelf, pink basket banner, soft selected supplier, start picker, original save and carton and price controls; type check, lint, rules passed | No browser or screenshot. Start banner currently has truck only, not the full empty rack drawing. |
| 10.3 Send a draft for approval | built | DraftView, SendOrderModal, PurchaseOrderDetailsHomeLayout; draft banner, right Ready to send panel, permission note, supplier portal/contact distinction, persistent result modal; type check, lint, rules passed | No browser or screenshot. Contact person not present in order detail contract, shows supplier phone if present. Result flow not exercised. |
| 10.4 Approve or send back | built | DecisionView, OrderDecisionModal, DetailsHomeLayout, OrderLines; shared list/detail confirmation and reason pages, permission limits, results actions, pack marks from actual quantity; type check, lint, rules passed | No browser/screenshot; supplier contact person not included in order detail, banner has truck but no additional pack panel. No mutation verified. |
| 10.5 Record supplier answer | built | FollowView, PhoneAnswerDrawer, shared ChoiceCard and Calendar; fixed pink call and product cards, fixed choices, conditional calendar/reason, query link opens drawer, original conflict handling; type check, lint, rules passed | No browser/screenshot; confirm query navigation and calendar at phone width. |
| 10.6 Follow and close | built | ArrivalPanel, OrderSteps, NextStep, FollowView, CancelOrderModal, CloseOrderModal; pink banner, softer steps, summary boxes, close and cancel result pages; type check, lint, rules passed | No browser/screenshot; no standalone product pack/damage drawing in banner; no record payment (spec says API absent); verify mutations and result view. |

Group A partial checkpoint: first six screens built, three portal screens remain. Local commit for first three screens: 9d21e43. Push returned username/auth error.
| 18.2 Supplier home and company picker | built | PortalDashboardHomeLayout, PortalCompanyMenu, PortalAnswerModal; due banner, linked actual counts, open orders sorted by date, soft chosen company, answer dialogs over home | Each of 3 statuses fetched up to 100 rows, next 12 displayed. Browser unavailable, no screenshot. Same-day cards currently separate; no full pack art in main banner. |
| 18.3 Supplier purchase orders | built | PortalOrdersSection, PortalOrderRow, OrderSteps; one road and actual goods per order, list actions, preserved search/filter/auto-paging | Browser unavailable, no screenshot. |
| 18.4 Supplier accept or decline | built | PortalOrderDetailsHomeLayout, AnswerOrder, PortalAnswerModal, OrderSteps; two wide question windows reused across home/list/detail, shared success/error, date options and calendar, reason choices and accepted/declined page states with scaled pack art | Browser unavailable, no screenshot; actual mutations and error responses not exercised. |

Group A complete as built, not visually verified. Final group checks: `npx tsc --noEmit`, `npx eslint` on changed files and `node design-reference/check-rules.mjs` passed. `NEXT_PUBLIC_API_MOCKS=on npm run build` passed (72 pages). No production data used. Group commits remain local; GitHub push permission unavailable.

## B. Sell and deliver

| Screen | State | Files / checks | What remains |
|---|---|---|---|
| 13.1 Sales orders list | built | SalesOrdersHomeLayout, OrdersSection, OrderList; three shop cards per desktop row, seven-stage progress and actual pieces, date/payment status, shared surface and pager, card skeletons; type check, lint, rules passed | Backend-required section 23 changes and tests **blocked**: backend branch cannot be accessed. Product details unavailable from list contract, so shop window remains empty rather than inventing products. No browser/screenshot. |

| 13.2 New sales order | built | OrderPad, ProductGrid, ShopDrawer, OrderLines, NumberPad; shop picker and basket, quantity/packs, manager price edit, existing submission and credit | No browser/screenshot; shop listing does not include ordered products, so shop windows have no invented goods. |
| 13.3 Order waiting for a yes | built | SalesOrderSummary, PendingOrder, SalesOrderDetailsHomeLayout; seven steps, pink banner, products/details/history and decision panel | No browser/screenshot; mutation not exercised. |
| 13.4 Confirm and reserve stock | built | ConfirmOrder, CancelOrderModal; fixed question and result modal, stock/credit validation, actual reservations from response | **Backend part blocked** (section 25, authoritative pre-reservation batch/shelf read and test): backend branch inaccessible. Existing inventory read provides an explicitly labelled estimate, not a reservation. No browser/screenshot. |
| 13.5 Delivered order | built | OrderJourney, SalesOrderSummary, Glasses; paid/due banner and payment action with existing modal, history and failed delivery attempts | No browser/screenshot; real payment and delivery mutations not exercised. |

Checks for screens 13.2–13.5: TypeScript, changed-file ESLint and design rules passed. The backend is still unavailable.

| 15.1 Scan | built | ScannerSection, ScannerHomeLayout, CameraView; camera and code entry left, product/empty/unknown result and offline queue right; existing scan lookup and send queue preserved | No browser/screenshot; camera and queue not exercised. The barcode is a decorative generic icon with the actual code, not a scannable barcode; camera-off words follow the joined default. |
| 15.2 Orders to pick | built | PickingHomeLayout, OtherPicks, NextPickCard, PickListPrint, pick line schema; selection changes walk only, actual shelves, batches, expiry when supplied, print and start | No browser/screenshot or print verification; expiry shown only when returned by API. |
| 15.3 Pick an order | built | PickOrderHomeLayout, PickWalk, RackView, StopList; left walk, middle rack, always-open scan, wrong product alert/beep and disabled take, picked summary and pack link | No browser/screenshot; camera, sound and mutations not exercised. Less-is-there omitted as explicitly required by spec until backend exists; no backend changes. |

Checks for 15.1–15.3: TypeScript, changed-file ESLint and design rules passed. Commit b57813a contains sales-order entry, decision and delivered views; GitHub push authentication failed again.

| 15.4 Pack an order | built | PackOrderHomeLayout, PackBoard, PackSquares, ScanField, ShopBox, PackedModal; combined scan and squares card, selected product chips, count/shopping panels, typed quantities, fixed result with actual invoice and box art | No browser/screenshot; camera, wrong-scan sound, printing and mutations not exercised. Original large-order square cap retained (60, remainder shown as a count). Print action opens existing invoice for printing. |
| 15.5 Assign a delivery | built | AssignModal, shared modal result artwork, VanDrawing; pink packed banner, soft chosen person, actual warehouse membership and load, van in result | No browser/screenshot; assign/retry mutation not exercised. The drawn map represents area, not precise location. |
| 15.6 Dispatch | built | DispatchHomeLayout, CityMap, StopRows, StopCard; Map / By person switch on desktop and phone, warehouse/driver lanes, order cards read product details from existing order endpoint, staff scope stays intact | No browser/screenshot. List shop windows use empty illustrations until detail data is available; unknown areas appear below map. May issue detail reads for each visible grouped card; no new API. |
| 15.7 Send the goods out | built | SendOutModal, VanDrawing, shared result artwork; selected cards and totals, read-only waiting page, successful/failed cards and server messages | No browser/screenshot; sequential sends and partial failure not exercised. Existing delivery list amount is order total, not computed from payment history. |
| 15.8 Complete delivery and take payment | built | TakePayment, PaymentChoice, InvoicePaper, DeliveredModal; invoice drawing and actual totals, choice cards and amount/reference on right, pink to-collect banner, result invoice card | No browser/screenshot; payments and print not exercised. Later six-digit code/returned-goods states intentionally excluded per spec (API-15-4 not authorized). |
| 15.9 Failed delivery and new attempt | built | NotDeliveredDrawer converted to centered reason and retry pages, CompleteDeliveryHomeLayout and DispatchHomeLayout callers; staff saves reason only, manager can retry or defer, saved reason not resubmitted after retry error, result artwork | No browser/screenshot; mutation, discard guard and manager retry not exercised. Bring it back intentionally omitted (API-15-5 not authorized). |

Group B frontend changes built, not visually verified. TypeScript, changed-file ESLint and design rules passed for the last batch. Browser verification remains unavailable, as does backend access; no screenshots were fabricated.

Group B production build: `NEXT_PUBLIC_API_MOCKS=on npm run build` passed. No production database was used. Push remains unavailable due to GitHub authentication; commits are local in the cloud checkout.


## C. Shops and money

| Screen | State | Files / checks | What remains |
|---|---|---|---|
| 9.1 Shops and dues | built | ShopsHomeLayout, ShopCards, ShopBanner, ShopFront; pink road banner, shop front, real credit and due amounts, paging and search | No browser/screenshot. Overall totals shown only when all unfiltered pages are loaded; generic decorative goods only. |
| 9.2 New shop | built | NewShopDrawer, ShopFront; live white sign, fields and warehouse selection, existing validation and permissions | No browser/screenshot; create and duplicate-phone response not exercised. |
| 9.3 Shop detail | built | ShopDetailsHomeLayout, ShopBanner, ShopCredit, ShopHistory; due dates from actual open bills, credit and contact, history tabs and existing actions | No browser/screenshot. In-transit and piece-level history omitted per spec; calendar shown only when actual delivery and due dates are available. |
| 9.4 Credit limit and payment days | built | CreditTermsModal; pink preview, calendar, credit boxes and shared result, existing mutation | No browser/screenshot; update not exercised. |
| 14.1 Invoices | built | InvoicesHomeLayout, InvoiceList; day-grouped list, actual invoice amounts and line counts, search and paging | No browser/screenshot. API-14-1 not available; list has no paid/due values or status, so no invented figures or filtering by payment state. Day subtotals cover rows loaded so far. |
| 14.2 Invoice | built | InvoiceDetailsHomeLayout, OpenedInvoice, InvoicePaper, InvoiceMoney; large paper beside pink balance and payment history, product marks, record action, print and revision handling | No browser/screenshot; printing and payment mutation not exercised. Current balance reads existing order endpoint, not a historical invoice revision balance. |
| 14.3 Record a payment and split it | built | PaymentForm, Glasses, RecordPaymentModal; pink banner, payment choices, live allocation preview and result with server allocations, shared modal reused | No browser/screenshot; real payment allocation not exercised. Result remaining due estimated from pre-submit balance and actual payment, not a separately fetched post-save balance. Shop drawing has no invented products. |
| 14.4 Shop ledger | built | ShopLedgerView, LedgerBills, OwesNow, PaymentDrawer; pink road, actual amounts by order, payment detail drawer and print | No browser/screenshot. Correction, hand-in and returns credit intentionally excluded as instructed. |
| 18.6 Supplier: money owed | built | PortalPaymentsHomeLayout, PortalPaymentsSection, portal-nav, portal.service; dashboard due and real order pages, good-piece value, company picker, order links | No browser/screenshot. No payment-list endpoint or mock payable file; card amounts always labelled value of good pieces, not per-order owed. Answer goes to existing order detail. |

Group C TypeScript, changed-file ESLint and design-rule check passed. No production data used. No browser screenshots because no usable browser for the local cloud server.

Group C production build passed with NEXT_PUBLIC_API_MOCKS=on. Push still requires credentials; committed locally.


## D. Stock

| Screen | State | Files / checks | What remains |
|---|---|---|---|
| 12.1 Inventory | built | InventorySection, InventoryTable, StockOverview; left selected product list, two-column desktop stock detail, phone drawer, product drawings, existing stock and movement reads, PO link | No browser/screenshot. Low/expiry chips refine server attention pages on the client; counts only from loaded rows. Available is the API value; awaiting putaway is separate rather than subtracted without contract proof. No shelf details when fixtures lack them. |
| 12.2 Stock of one product | built | New inventory/[productId] route and ProductStockHomeLayout; actual batch lanes ordered by expiry, per-warehouse shelves, quarantine/receiving, movement history, links | No browser/screenshot. No assertion of exact pick order: batch/shelf restrictions and available quantities depend on existing server response. |
| 12.3 Stock movements | built | StockMovementsSection, StockMovementsTable; pink banner with no unreturned totals, product/from/to arrows, reference links, search/paging, CSV | No browser/screenshot; CSV not exercised. Each ledger row has one location; counterpart is labelled unknown for putaway/relocation rather than fabricated. API-12-1 remains unchanged. |
| 12.4 Batches and expiry | built | BatchesSection, BatchBlockModal; left list ordered by expiry among loaded rows, selected details, soft status and totals for rows shown | No browser/screenshot; mock-only service per spec; totals are loaded/filtered, no cost or money at risk. |
| 12.5 Batch detail and recall | built | BatchDetailsSection, BatchBlockModal, RecallCard, shared result and print styles; actual location and recipient cards, blocked status, reason, recall preview/result and call links | No browser/screenshot; no messages sent, no mutation verified. Existing fixture commands may not persist. Missing movement history indicated; no invented loss quantities. |
| 12.6 Reorder planner | built | ReorderPlannerSection, ReorderDraftModal, NewPurchaseOrderHomeLayout; days-left bars, selection/carton controls, confirmation, draft-only existing service and result links | No browser/screenshot or draft mutations verified. One draft per supplier AND warehouse because orders require a single destination. Unknown buying price opens prefilled new order. No automatic submit. |

| 16.1 Transfers between warehouses | built | TransfersSection, TransferSuggestion, TransferDetailsPanel, NewTransferDialog, ReceiveTransferDialog; suggestion road, three columns, see-all list, send/cancel and receive questions/results | No browser/screenshot or mutations exercised. Existing service returns no ID for new transfer; result uses submitted counts. |
| 16.2 Stock counts and adjustments | built | StockCountsSection, CountPanel, CountReview, CountSheet, StartCountDialog; manager differences, matched lines, blind staff entry, existing saves, approve and recount questions/results | No browser/screenshot. Existing count service returns void; no invented count number. Actual permissions require server enforcement. |
| 16.3 Returns and quarantine | built | ReturnsSection, ReturnsSummary, ReturnDecisionForm, ReturnFormDialog; quarantine shelf, waiting cards, decided list, record and decision modals | No browser/screenshot. Existing return command returns void; no invented return ID or credit on result. Transfers and receiving quarantine rows are shown but cannot be decided with the shop-return-only service. The mock commands may not persist. |

Group D TypeScript, changed-file ESLint and design rules passed. Backend unchanged as directed. No browser screenshots were fabricated.

Group D production build passed (73 routes, NEXT_PUBLIC_API_MOCKS=on). GitHub push still requires credentials; commits retained locally.

## E. Warehouses, products, suppliers

| Screen | State | Files / checks | What remains |
|---|---|---|---|
| 6.1 Warehouses | built | WarehouseCards; two large illustrated cards, shelf use, manager and stock value, existing creation and detail links | No browser/screenshot; warehouse artwork has empty shelves because product detail is not in this list response. |
| 6.2 New warehouse | built | NewWarehouseDrawer; live name/city preview, existing form and next-step timeline, ready drawer | No browser/screenshot; create was not executed. |
| 6.3 Warehouse detail | built | WarehouseBanner, WarehouseDetailsHomeLayout, shelf-state; pink attention banner with receiving/quarantine counts, stock and shelf totals below, zone panels | No browser/screenshot. No numbers shown before map data arrives. |
| 6.4 Zones, racks and shelves | built | FloorGrid; existing coordinate-based floor editor with soft rack drawing, existing edit panels and mutations | No browser/screenshot or floor edits executed. |
| 6.5 Warehouse map | built | WarehouseMapSection, shelf-state; rack coordinates, color state and piece labels, map/list switch, retained product search and shelf details | No browser/screenshot. No capacity percentages because shelf capacity is not in current contract. |
| 7.1 Product catalog | built | ProductCards, ProductsHomeLayout; illustrated grid, detail links, existing automatic infinite scroll and search | No browser/screenshot. |
| 7.2 New product | built | NewProductDrawer; existing side panel with tinted product preview and fields, category/supplier choice and add another | No browser/screenshot; create not exercised. |
| 7.3 Product detail | built | ProductDetailsSection, BatchBlockDialog; pink available-stock banner, recent movement chart, actual warehouse and batch details, block/unblock question and result | No browser/screenshot. Chart represents recent net changes only, not fabricated historical balances. |
| 8.1 Suppliers | built | SupplierCards; illustrated supplier cards, due, portal state, detail link and call action; inactive suppliers remain accessible | No browser/screenshot. Product placeholders show actual count, not invented names. |
| 8.2 New supplier | built | NewSupplierDrawer; live supplier preview, existing quick contact form and optional fields | No browser/screenshot; create was not exercised. |
| 8.3 Supplier detail | built | SupplierDetailsHomeLayout, SupplierPromises; pink owed banner, real products, existing promised/received timeline, facts and product list | No browser/screenshot. Timeline uses existing capped order history; not a full-history measure. |
| 8.4 Invite supplier | built | InviteSupplierModal; illustrated compact shared multipage question and link result, actual returned invitation and existing owner permission | No browser/screenshot; no invitation was sent. |

Group E TypeScript, changed-file ESLint, design rules and production build (73 routes, mock API) passed. No browser/screenshots; changes have not been seen working. GitHub push remains unavailable.

## F. Company and team

| Screen | State | Files / checks | What remains |
|---|---|---|---|
| 2.6 Choose a workspace | built | CompanyList, WorkspaceShell; existing company popover with soft selection, mobile company popover and live switch | No browser/screenshot; no switch performed. |
| 3.2 First warehouse | built | FirstWarehouseSection, SizeCards; size preview, soft selection, actual configured rack/shelf totals and existing form | No browser/screenshot; setup mutations not exercised. |
| 3.3 Trial started and checklist | built | SetupChecklist, SetupChecklistHomeLayout; five real setup steps and progress artwork | No browser/screenshot. Setup progress reads existing services, not invented completion. |
| 3.4 Opening stock and dues | built | OpeningBalancesSection, ConfirmOpeningDialog; three lists and three actual draft totals, question and demo result | No browser/screenshot. Existing local-only demo explicitly labelled; backend opening-balance write is unavailable and out of scope. |
| 4.1 Team members | built | MemberList, MemberProfile, EmployeesHomeLayout; soft selected list, profile and existing permission scope | No browser/screenshot; no backend reads tested. |
| 4.2 Invite a team member | built | InviteForm, TeamModal; single form, name preview and existing role/warehouse controls | No browser/screenshot; no invitations sent. |
| 4.3 Invitation link and resend | built | InviteLink; shared modal result, existing returned link, resend spinner and retry | No browser/screenshot; no invitation resent. |
| 4.4 Member access and roles | built | MemberAccessDrawer; owner-only drawer from profile, actual role, warehouse and permissions | No browser/screenshot. **Role/access changes blocked:** existing service has no update endpoint; drawer is read-only, no new backend work authorized. |
| 5.1 Company settings | built | CompanyDetailsSection, TextField; company preview, labels left/fields right, old validation and mutations | No browser/screenshot; settings not saved. |
| 5.2 Plan and trial | built | PlanStatusCard, SubscriptionSection, ChangePlanDialog; pink status banner, 30-day calendar ending on actual trial expiry, shared test-mode plan question/result | No browser/screenshot; no subscription change. Actual trial start date unavailable, calendar is a labelled 30-day window rather than asserted duration. |
| 5.3 Help and report a problem | built | HelpDrawer, HelpSection, ReportProblemDialog, WorkspaceShell; help drawer on current page, search, report form and history | No browser/screenshot. Existing local demo explicitly labelled; no reports, emails or screenshots sent to support. Actual report service is unavailable. |

Group F TypeScript, changed-file ESLint, design-rule check and mock-flag production build passed. Final company menu link addition separately passed TypeScript, ESLint and rules. No browser or screenshots. Push is still blocked.

## Continuation: repository handoff and validation scope

The original 16-commit checkpoint was transferred to the owner's GitHub fork, then to Zarif207's `feature/stockflow-locked-designs` in draft PR #32; the two remote commit trees matched. The log counts 99 planned items: 10 marked done before this run, 74 built, and 15 remaining. This continuation implements groups G and H; prior built screens are not assumed to have passed visual QA. Backend repository access was rechecked and returned HTTP 404. Sections 23 and 25 backend changes and tests remain blocked, and no production database or data was used.

The earlier preview captures are actual browser output, not the locked reference artwork. They are saved under `design-reference/built/preview-*.png` for purchase orders, inventory, sales orders, transfers, warehouses, and returns. These are partial visual evidence only; they do not establish full reference or interaction parity.

## G. Home and reports

| Screen | State | Files / checks | What remains |
|---|---|---|---|
| 17.2 Manager dashboard | built | DashboardHomeLayout, CompanyBoard, MoneyStreet, ManagerPanels; same street banner, warehouse figures, stock flow, pending confirmations, low-stock and warehouse panels | Shared demo board is company-wide; scope labelled. Live manager scope and mutations not verified. |
| 17.3 Staff home | built | StaffHomeLayout, StaffTasksSection, workspace-nav, home-route; priority work, staff counts, role-gated new sale, accessible dashboard home | API-17-1 cash held absent; no new endpoint. Live tasks and role enforcement not verified. |
| 17.4 My tasks | built | TasksHomeLayout, task-groups, TasksSection, TaskArt; three task columns plus count when present, mobile switch, drag and keyboard reordering persisted locally per membership | Count links existing list, per-count detail unavailable; task reorder does not change server task priority. |
| 17.5 Alerts | built | AlertsHomeLayout, AlertsSection, alerts hooks; now/this week/later grouping and available alert details | Transfer differences and precise missing contract fields not fabricated. |
| 17.6 Reports | built | ReportsHomeLayout, ReportsHighlights, ReportsSection, ReportLibrary, WarehouseComparison; single page of available figures, charts and tables | No unavailable daily sales, top products or shops series fabricated; real API parity not tested. |
| 17.7 Activity history | built | ActivityHomeLayout and activity sections; sentences, filters and detail using existing sample records in explicit mock mode | Live activity contract unavailable, demo only. |
| 17.8 AI assistant | built | AssistantDrawer, AssistantHomeLayout, AssistantSection, WorkspaceShell; role-gated contextual drawer and existing assistant query / conversation | Mock replies labelled; company-wide sample answer hidden for managers. Real AI response and permissions not exercised. |

## H. Platform admin

| Screen | State | Files / checks | What remains |
|---|---|---|---|
| 19.1 Platform dashboard | built | PlatformDashboardHomeLayout, PlatformStatCards, RecentCompaniesSection, CompanyHouse; white dashboard, real totals, cumulative registration chart and illustrated company street | Registration data is from loaded companies; missing company records aren't invented. |
| 19.2 Companies | built | CompaniesHomeLayout, CompaniesSection, CompanyCards; capacity marks, status and plan search, card links | Live filters and paging not verified. |
| 19.3 Company detail | built | CompanyDetailDrawer, StatusChangeDialog; detail facts and suspend/reactivate question/result | Current API has no reason field; reason is confirmation-only. No live suspend/reactivate executed. |
| 19.4 Plans | built | PlansHomeLayout, PlansSection; side-by-side plan cards, prices and limits, inline editing and real plan counts | Plan edits not executed; no unreturned counts fabricated. |
| 19.5 Subscriptions and trials | built | Subscriptions route and layout; timeline of known trial periods, plan/status | Paid period start/end absent in API; no invented dates. |
| 19.6 Problem reports | built | ReportsSection, report list; oldest loaded open report first, age, status chips, answer/solve actions | Server-wide oldest cannot be guaranteed if more pages remain; actions not executed. |
| 19.7 Problem report detail | built | ReportDetailsHomeLayout, ReportPicture, ReportConversation; picture if provided or labelled page representation, actual facts and conversation | Actual screenshot, reporter role or body absent from sample/contract; no fictional image. |
| 19.8 System health and trial length | built | System route, SystemHomeLayout, platform shell/nav; overall health, recheck, trial/AI settings | Real health and save not exercised; no separate live/ready endpoints assumed. |

Continuation checks: final changed-source ESLint (54 files), TypeScript, design-rule check and npm run ai:check passed before commit formatting. npm ci completed on Node 24.24.0. Mock browser smoke checks rendered 14 new screens at 1440px and 390px without uncaught errors or horizontal overflow. 19.3 phone confirmation displayed; desktop click was intercepted by the Next development overlay, so desktop modal remains unverified. No live mutations or backend integration tested. The 29 browser captures are in the cloud checkout only and have not been published. Production build recheck started; completion not yet recorded. Screens stay built (not full parity-verified), not done.

## Local browser check, 27 December

Frontend, backend and a disposable embedded Postgres with seeded demo records, on one machine. No production data.
Every screen was opened in Chrome at 1440px and 390px and saved as `design-reference/built/<screen>.png` and
`<screen>-phone.png`; open windows and drawers are `<screen>-window`, `-order` or `-drawer` files. Each was
compared with its locked picture, or with the default named in `remaining.md`, in two review rounds, and what
was found was fixed and captured again. These states replace the "What remains" notes above about browsers,
screenshots and backend access.

States: **verified** = seen at both widths, no known difference left. **sample** = verified, but the named records
come from the app's own sample files because the backend has no endpoint yet. **blocked** = a part cannot be built
without the backend.

Save steps, run afterwards through the screens against the local backend, all returned success with no page or
console error: create, approve and supplier answer on a purchase order (also a manager sending one over the
limit to the owner); count, quality, receipt and put away; new sales order through confirm, pick by typed code,
pack, assign, send out, part payment and further payments; new shop, credit terms, supplier, supplier invite,
product, warehouse with zone, rack and shelves, team invitation and resend; cancelling either order, supplier
saying no, a failed delivery and its retry; platform suspend and reactivate; log in and out for every role. It
found no log-out button for the platform admin, now added. The demo data was then restored.

Still not seen: camera scanning, printing, CSV downloads, and saves on the sample-data screens.

Backend (sections 23 and 25, for 13.1 and 13.4): made with a test, its integration tests passing, and pushed to
`feat/vercel-deployment` in the backend repository.

For the owner: Alerts (17.5), Reports (17.6) and Activity (17.7) open only by their address. The menu list in
`GOAL.md` leaves them out, so no link was added.

### Sign in and start

| Screen | State | Note |
|---|---|---|
| 2.1 Register a company | verified |  |
| 2.2 Confirm your email | verified |  |
| 2.3 Log in | verified |  |
| 2.4 Forgot password | verified |  |
| 2.5 Set a new password | verified |  |
| 2.7 Team invitation | verified |  |
| 3.1 Create a company | verified |  |
| 18.1 Supplier invitation | verified |  |

### Shared pieces and dashboards

| Screen | State | Note |
|---|---|---|
| 1.1 Sidebar | verified |  |
| 1.2 Data table | verified |  |
| 1.3 Form | verified |  |
| 1.4 Empty, loading, error and not allowed | verified |  |
| 17.1 Owner dashboard | verified |  |
| 17.2 Manager dashboard | verified |  |
| 17.3 Staff home | verified | Cash held waits for API-17-1. |

### Company and team

| Screen | State | Note |
|---|---|---|
| 2.6 Choose a workspace | verified |  |
| 3.2 First warehouse | verified |  |
| 3.3 Trial started and checklist | sample | Sample records: subscription (it says active, so the free-trial line is hidden). |
| 3.4 Opening stock and dues | verified | Saving opening balances has no endpoint; the screen says it is a local demo. |
| 4.1 Team members | verified |  |
| 4.2 Invite a team member | verified |  |
| 4.3 Invitation link and resend | verified |  |
| 4.4 Member access and roles | blocked | No endpoint changes a member's role or permissions, so the drawer is read-only. |
| 5.1 Company settings | sample | Sample records: company settings. |
| 5.2 Plan and trial | sample | Sample records: plan and usage. |
| 5.3 Help and report a problem | verified | Sending a problem report has no endpoint; the screen says it is a local demo. |

### Warehouses, products, suppliers

| Screen | State | Note |
|---|---|---|
| 6.1 Warehouses | verified |  |
| 6.2 New warehouse | verified |  |
| 6.3 Warehouse detail | verified |  |
| 6.4 Zones, racks and shelves | verified |  |
| 6.5 Warehouse map | verified |  |
| 7.1 Product catalog | verified | Category chips wait for API-7-1. |
| 7.2 New product | verified |  |
| 7.3 Product detail | verified |  |
| 8.1 Suppliers | verified |  |
| 8.2 New supplier | verified |  |
| 8.3 Supplier detail | verified |  |
| 8.4 Invite supplier | verified |  |

### Shops and money

| Screen | State | Note |
|---|---|---|
| 9.1 Shops and dues | verified |  |
| 9.2 New shop | verified |  |
| 9.3 Shop detail | verified |  |
| 9.4 Credit limit and payment days | verified |  |
| 14.1 Invoices | verified | Paid, due and status in the list wait for API-14-1. |
| 14.2 Invoice | verified |  |
| 14.3 Record a payment and split it | verified |  |
| 14.4 Shop ledger | verified |  |

### Buying and receiving

| Screen | State | Note |
|---|---|---|
| 10.1 Purchase orders list | verified |  |
| 10.2 New purchase order | verified |  |
| 10.3 Send a draft for approval | verified |  |
| 10.4 Approve or send back | verified |  |
| 10.5 Record supplier answer | verified |  |
| 10.6 Follow and close | verified |  |
| 11.1 Arrivals | verified |  |
| 11.2 Count a delivery | verified |  |
| 11.3 Check the quality | verified |  |
| 11.4 Goods receipt | verified |  |
| 11.5 Waiting for a shelf | verified |  |
| 11.6 Put goods on a shelf | verified |  |

### Stock

| Screen | State | Note |
|---|---|---|
| 12.1 Inventory | verified |  |
| 12.2 Stock of one product | verified |  |
| 12.3 Stock movements | verified |  |
| 12.4 Batches and expiry | sample | Sample records: batches. |
| 12.5 Batch detail and recall | sample | Sample records: batch journey. |
| 12.6 Reorder planner | sample | Sample records: reorder suggestions. |
| 16.1 Transfers between warehouses | sample | Sample records: transfers. |
| 16.2 Stock counts and adjustments | sample | Sample records: stock counts. |
| 16.3 Returns and quarantine | sample | Sample records: returns and quarantine. |

### Selling, picking and delivery

| Screen | State | Note |
|---|---|---|
| 13.1 Sales orders list | verified | Goods in the shop windows need the backend change below (pushed; needed wherever this runs); without it the windows are empty. |
| 13.2 New sales order | verified |  |
| 13.3 Order waiting for a yes | verified |  |
| 13.4 Confirm and reserve stock | verified | Exact shelves and batches need the backend change below (pushed; needed wherever this runs); without it the screen says it is an estimate. |
| 13.5 Delivered order | verified |  |
| 15.1 Scan | verified |  |
| 15.2 Orders to pick | verified |  |
| 15.3 Pick an order | verified |  |
| 15.4 Pack an order | verified |  |
| 15.5 Assign a delivery | verified |  |
| 15.6 Dispatch | verified |  |
| 15.7 Send the goods out | verified |  |
| 15.8 Complete delivery and take payment | verified |  |
| 15.9 Failed delivery and new attempt | verified |  |

### Home and reports

| Screen | State | Note |
|---|---|---|
| 17.4 My tasks | verified |  |
| 17.5 Alerts | sample | Sample records: batch rows (the counts are real, so fewer rows than a count can show). |
| 17.6 Reports | sample | Sample records: report figures. |
| 17.7 Activity history | blocked | Live history waits for API-17-4. In the normal app it shows the not-available state; it was checked in sample-data mode. |
| 17.8 AI assistant | sample | Sample records: assistant answers. |

### Supplier portal

| Screen | State | Note |
|---|---|---|
| 18.2 Supplier home and company picker | verified |  |
| 18.3 Supplier purchase orders | verified |  |
| 18.4 Supplier accept or decline | verified |  |
| 18.5 Supplier: what arrived | verified |  |
| 18.6 Supplier: money owed | verified |  |

### Platform admin

| Screen | State | Note |
|---|---|---|
| 19.1 Platform dashboard | verified |  |
| 19.2 Companies | verified |  |
| 19.3 Company detail | verified |  |
| 19.4 Plans | sample | Sample records: plan prices and limits. |
| 19.5 Subscriptions and trials | verified |  |
| 19.6 Problem reports | sample | Sample records: problem reports. |
| 19.7 Problem report detail | sample | Sample records: problem report. |
| 19.8 System health and trial length | sample | Sample records: health and settings. |
