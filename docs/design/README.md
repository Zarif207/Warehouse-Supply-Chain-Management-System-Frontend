# StockFlow design (from Claude Design)

The approved screen designs for StockFlow, exported from the team's Claude Design canvas. Use them as the visual and copy reference when building a screen.

Live canvas (owner: Zarif): https://claude.ai/artifact/FHHZNjiHfQuqE51ZTL1Koh
Exported: 16 Dec 2026. If the canvas changes, export again and replace `artboards/`.

## How to use it

1. Find the screen in the table below. Open only that artboard file and the shared parts it imports (`Sidebar`, `Topbar`, `SiteNav`, `SiteFooter`).
2. Build it the repo way. The artboard tells you **what** the screen shows (layout, order of sections, labels, copy, states). The rules tell you **how** to build it.
3. Do not copy the artboard markup into the app. It is mockup markup:
   - `<sc-for>`, `<sc-if>`, `<dc-import>`, `{{...}}` and the `class Component extends DCLogic` script belong to the design tool. Rebuild them as React components, props and state.
   - Inline styles become Tailwind theme tokens. No arbitrary values (`design-system.md`).
   - Names, amounts and dates are sample data. Real data comes from the API (`api.md`).
   - `/_blob/...` links are design-tool uploads (3D bundle and posters). They do not work outside the canvas.

## When things disagree

| Question | Wins |
|---|---|
| Behaviour, statuses, permissions, business rules | `docs/PRD.md` |
| Colours, fonts, radius, spacing, components | `.ai/rules/design-system.md` and `.ai/PROJECT-CHOICES.md` |
| Folder, route and file placement | `.ai/rules/folder-structure.md` and `.ai/rules/routing.md` |
| Layout, section order, labels and copy | This design |

Report every disagreement under `🔴 Red flags`. Do not silently pick one side.

Font: the team chose **Figtree** on 2026-12-16; `src/app/layout.tsx` loads it with `next/font` as the theme's sans font.

## Design tokens used

Mapped as Tailwind theme tokens in `src/app/globals.css`. Where a row has two values, the second is the `-soft` token (`muted-soft`, `hairline-soft`), except surfaces: `surface-soft` / `surface-strong`.

| Token | Value | Use |
|---|---|---|
| primary | `#FF385C` | main actions only |
| primary-active | `#E00B41` | pressed main action |
| primary-disabled | `#FFD1DA` | disabled main action, light pink tints |
| ink | `#222222` | headings, main text, active sidebar pill |
| body | `#3F3F3F` | body text |
| muted | `#6A6A6A` / `#929292` | secondary text |
| hairline | `#DDDDDD` / `#EBEBEB` | borders and dividers |
| border-strong | `#C1C1C1` | secondary button border |
| surface-soft | `#F7F7F7` / `#F2F2F2` | soft backgrounds |
| error-strong on error-soft | `#C50000` on `#F7D4D6` | errors and blocked states |
| success | `#067647` on `#ECFDF3` | done, paid, in stock (`.chip ok`) |
| warning | `#B54708` on `#FFF4E5` | waiting, partly done, low stock (`.chip warn`) |
| info | `#1E40AF` on `#EFF6FF` | information (`.chip info`) |
| neutral | body on surface-strong | no judgement (`.chip neu`) |
| luxe | `#460479` | AI assistant accent only |
| radius | 8px / 14px / full | `rounded-sm` buttons and inputs, `rounded-md` cards, `rounded-full` pills |

## Screen map

The canvas groups artboards into pages (see `artboards/canvas.json`). "Planned" routes are in `.ai/rules/routing.md` → Planned routes from the PRD.

### Public site — route group `(public)`, module `modules/public/`
| Artboard | Route |
|---|---|
| `Home.dc.html` | `/` |
| `Features.dc.html`, `Solutions.dc.html`, `Contact.dc.html` | `/features`, `/solutions`, `/contact` (planned) |
| `Pricing.dc.html` | `/pricing` |
| `Login.dc.html` | `/login` (includes the 4 demo login buttons) |
| `Onboarding.dc.html` | `/workspace/[companySlug]/onboarding` (planned) |
| `SiteNav.dc.html`, `SiteFooter.dc.html`, `MegaMenu.dc.html` | public layout parts |

### Company workspace — route group `(company)/workspace/[companySlug]`, modules `modules/company/<domain>/`
| Artboard | Route |
|---|---|
| `Sidebar.dc.html`, `Topbar.dc.html` | workspace layout parts (sidebar groups: Overview, Buying, Selling, Stock, Company) |
| `Main.dc.html` | `dashboard` |
| `Assistant.dc.html` | `ai-assistant` |
| `PurchaseOrders.dc.html` | `purchase-orders` |
| `PurchaseOrder.dc.html` | `purchase-orders/[purchaseOrderId]` (planned) |
| `Receiving.dc.html` | `receiving` |
| `Suppliers.dc.html` | `suppliers` and `suppliers/[supplierId]` (planned) |
| `Planner.dc.html` | `reorder-planner` (planned) |
| `SalesOrders.dc.html` | `sales-orders` |
| `SalesOrder.dc.html` | `sales-orders/[salesOrderId]` (planned) |
| `PickPack.dc.html` | `picking`, `packing`, `dispatch` |
| `Returns.dc.html` | `returns` (planned) |
| `Shops.dc.html` | `customers` and `customers/[customerId]` (planned) — "shops" in the UI |
| `RecordPayment.dc.html` | `payments` (planned) |
| `Invoice.dc.html` | `invoices/[invoiceId]` (planned) |
| `Inventory.dc.html` | `inventory` |
| `ProductDetail.dc.html`, `ProductForm.dc.html` | `products/[productId]`, `products/new` (planned) |
| `Warehouses.dc.html` | `warehouses/[warehouseId]/map` (planned) |
| `Transfers.dc.html` | `transfers` |
| `StockCount.dc.html` | `stock-adjustments` |
| `Ledger.dc.html` | `inventory/movements` (planned) |
| `Batch.dc.html` | `batches/[batchId]` (planned) |
| `Activity.dc.html` | `activity` (planned) |
| `Reports.dc.html` | `reports` |
| `Settings.dc.html` | `settings` and `employees` (owner only) |

### Platform — route group `(platform)/platform`, module `modules/platform/`
| Artboard | Route |
|---|---|
| `SuperAdmin.dc.html` | `/platform/dashboard`, `/platform/companies`, `/platform/plans` |

Not designed yet: phone screens for staff and SRs, the supplier portal `(portal)`, order tracking `/track/[trackingCode]`, register, help and problem reports. Build those from the PRD and ask before inventing a layout.
