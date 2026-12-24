# Mock data index

Generated in the backend repository. Do not edit.

| Endpoint (under `/api/v1`) | One real response | All rows |
|---|---|---|
| `GET /me (owner)` | api/me.owner.json |  |
| `GET /me (manager with a limit)` | api/me.manager.json |  |
| `GET /me (company switcher)` | api/me.manager-two-companies.json |  |
| `GET /me (staff)` | api/me.staff.json |  |
| `GET /me (SR)` | api/me.sales-rep.json |  |
| `GET /me (supplier)` | api/me.supplier.json |  |
| `GET /me (Platform Admin)` | api/me.platform-admin.json |  |
| `GET /company/settings` | api/company.settings.json |  |
| `GET /subscription` | api/subscription.json |  |
| `GET /plans` | api/plans.json |  |
| `GET /members` | api/members.json | records/members.json (12) |
| `GET /members/{id}` | api/members.detail.json |  |
| `GET /warehouses` | api/warehouses.json | records/warehouses.json (2) |
| `GET /warehouses/{id}` | api/warehouses.detail.json |  |
| `GET /warehouses/{id}/map` | api/warehouses.map.json |  |
| `GET /warehouses/{id}/map (second site)` | api/warehouses.map-chattogram.json |  |
| `GET /shelves/{id}` | api/shelves.detail.json |  |
| `GET /products` | api/products.json | records/products.json (50) |
| `GET /products/{id}` | api/products.detail.json |  |
| `GET /products/lookup` | api/products.lookup.json |  |
| `GET /categories` | api/categories.json |  |
| `GET /inventory` | api/inventory.json | records/inventory.json (100) |
| `GET /inventory/products/{id}` | api/inventory.product.json |  |
| `GET /stock-movements` | api/stock-movements.json | records/stock-movements.json (latest 400 of 2510) |
| `GET /batches` | api/batches.json | records/batches.json (112) |
| `GET /batches/{id}/journey` | api/batches.journey.json |  |
| `GET /batches/{id}/recipients` | api/batches.recipients.json |  |
| `GET /scans/lookup?code=` | api/scans.lookup.json |  |
| `GET /quarantine` | api/quarantine.json | records/quarantine.json (6) |
| `GET /suppliers` | api/suppliers.json | records/suppliers.json (9) |
| `GET /suppliers/{id}` | api/suppliers.detail.json |  |
| `GET /suppliers/{id}/payables` | api/suppliers.payables.json |  |
| `GET /purchase-orders` | api/purchase-orders.json | records/purchase-orders.json (41) |
| `GET /purchase-orders/{id}` | api/purchase-orders.detail.json |  |
| `GET /purchase-orders/{id} (PO-1046)` | api/purchase-orders.detail-received.json |  |
| `GET /receiving` | api/receiving.json | records/receiving.json (3) |
| `GET /receipts/{id}` | api/receipts.detail.json |  |
| `GET /putaways` | api/putaways.json | records/putaways.json (4) |
| `GET /shops` | api/shops.json | records/shops.json (35) |
| `GET /shops/{id}` | api/shops.detail.json |  |
| `GET /shops/{id}/payments` | api/shops.payments.json |  |
| `GET /shops/{id}/payments (Karim Store)` | api/shops.payments-karim-store.json |  |
| `GET /sales-orders` | api/sales-orders.json | records/sales-orders.json (154) |
| `GET /sales-orders/{id}` | api/sales-orders.detail.json |  |
| `GET /sales-orders/{id} (PENDING)` | api/sales-orders.detail-pending.json |  |
| `GET /sales-orders/{id} (short after a batch block)` | api/sales-orders.detail-short.json |  |
| `GET /pick-lists` | api/pick-lists.json | records/pick-lists.json (67) |
| `GET /sales-orders/{id}/packing` | api/sales-orders.packing.json |  |
| `GET /deliveries` | api/deliveries.json | records/deliveries.json (138) |
| `GET /tracking/{token}` | api/tracking.json |  |
| `GET /returns` | api/returns.json | records/returns.json (19) |
| `GET /returns/{id}` | api/returns.detail.json |  |
| `GET /sales-orders/{id}/invoices` | api/sales-orders.invoices.json |  |
| `GET /invoices/{id}` | api/invoices.detail.json |  |
| `GET /invoices (proposed, see docs/api)` | api/invoices.json | records/invoices.json (131) |
| `GET /collections` | api/collections.json |  |
| `GET /transfers` | api/transfers.json | records/transfers.json (10) |
| `GET /transfers/{id}` | api/transfers.detail.json |  |
| `GET /stock-counts` | api/stock-counts.json | records/stock-counts.json (9) |
| `GET /stock-counts/{id} (manager)` | api/stock-counts.detail.json |  |
| `GET /stock-counts/{id} (staff, expected quantity hidden)` | api/stock-counts.detail-staff.json |  |
| `GET /opening` | api/opening.json |  |
| `GET /dashboard (owner)` | api/dashboard.owner.json |  |
| `GET /dashboard (manager, Dhaka only)` | api/dashboard.manager.json |  |
| `GET /tasks (Jamal)` | api/tasks.json |  |
| `GET /dashboard (staff, Rafi)` | api/dashboard.staff.json |  |
| `GET /alerts` | api/alerts.json | records/alerts.json (37) |
| `GET /reports` | api/reports.json |  |
| `GET /reorder-suggestions` | api/reorder-suggestions.json | records/reorder-suggestions.json (98) |
| `GET /activities` | api/activities.json | records/activities.json (latest 400 of 975) |
| `GET /notifications (Sadia)` | api/notifications.json | records/notifications.json (65) |
| `GET /notifications/unread-count` | api/notifications.unread-count.json |  |
| `GET /emails` | api/emails.json | records/emails.json (367) |
| `GET /assistant` | api/assistant.json |  |
| `GET /assistant/history` | api/assistant.history.json |  |
| `GET /company-documents` | api/company-documents.json |  |
| `GET /problem-reports` | api/problem-reports.json | records/problem-reports.json (3) |
| `GET /portal/companies` | api/portal.companies.json |  |
| `GET /portal/purchase-orders` | api/portal.purchase-orders.json | records/portal.purchase-orders.json (4) |
| `GET /portal/purchase-orders/{id}` | api/portal.purchase-orders.detail.json |  |
| `GET /portal/payables` | api/portal.payables.json |  |
| `GET /portal/dashboard` | api/portal.dashboard.json |  |
| `GET /platform/companies` | api/platform.companies.json | records/platform.companies.json (8) |
| `GET /platform/companies/{id}` | api/platform.companies.detail.json |  |
| `GET /platform/plans` | api/platform.plans.json |  |
| `GET /platform/settings` | api/platform.settings.json |  |
| `GET /platform/health` | api/platform.health.json |  |
| `GET /platform/dashboard` | api/platform.dashboard.json |  |
| `GET /platform/problem-reports` | api/platform.problem-reports.json | records/platform.problem-reports.json (3) |
| `GET /products?search=zzz (no result)` | api/products.empty.json |  |
| `GET /products?page=3 (last page)` | api/products.page-3.json |  |
| `GET /opening/dues` | api/opening.dues.json |  |
| `GET /problem-reports/{id}` | api/problem-reports.detail.json |  |
| `GET /platform/problem-reports/{id}` | api/platform.problem-reports.detail.json |  |
| `GET /demo-imports` | api/demo-imports.json |  |
| `GET /demo-imports/{id}/impact` | api/demo-imports.impact.json |  |
| `GET /activities/{id}` | api/activities.detail.json |  |
| `GET /reorder-suggestions/{productId}` | api/reorder-suggestions.detail.json |  |
| `GET /transfers/suggestions` | api/transfers.suggestions.json | records/transfers.suggestions.json (7) |

## Requests that change something

Each file has the request to send and the response to expect.

| Endpoint (under `/api/v1`) | Example | Note |
|---|---|---|
| `POST /me/switch-company` | commands/me.switch-company.json | How the active company is kept waits for Q5. |
| `POST /companies` | commands/companies.create.json | The order of sign-up and company creation waits for Q7. |
| `PATCH /company/settings` | commands/company.settings.update.json |  |
| `POST /subscription/change-plan` | commands/subscription.change-plan.json | The test payment step waits for Q25. This shows the result after payment. |
| `POST /members/invitations` | commands/members.invite.json |  |
| `POST /members/invitations/{id}/resend` | commands/members.invitation-resend.json |  |
| `POST /members/invitations/{id}/cancel` | commands/members.invitation-cancel.json | What happens to the invited member waits for Q4. |
| `PATCH /members/{id}` | commands/members.update.json |  |
| `POST /members/{id}/deactivate` | commands/members.deactivate.json |  |
| `POST /members/{id}/reactivate` | commands/members.reactivate.json |  |
| `POST /invitations/lookup` | commands/invitations.lookup.json |  |
| `POST /invitations/accept` | commands/invitations.accept.json |  |
| `POST /warehouses` | commands/warehouses.create.json |  |
| `PATCH /warehouses/{id}` | commands/warehouses.update.json |  |
| `POST /warehouses/{id}/deactivate` | commands/warehouses.deactivate.json | Closing a site that still has stock or tasks is not decided yet. |
| `POST /warehouses/{id}/zones` | commands/zones.create.json |  |
| `POST /zones/{id}/racks` | commands/racks.create.json |  |
| `POST /racks/{id}/shelves` | commands/shelves.create.json |  |
| `PATCH /zones/{id}` | commands/zones.update.json |  |
| `PATCH /racks/{id}` | commands/racks.update.json |  |
| `PATCH /shelves/{id}` | commands/shelves.update.json |  |
| `DELETE /shelves/{id}` | commands/shelves.delete.json |  |
| `DELETE /racks/{id}` | commands/racks.delete.json |  |
| `DELETE /zones/{id}` | commands/zones.delete.json |  |
| `POST /products` | commands/products.create.json | An empty sku asks the server to make one. |
| `PATCH /products/{id}` | commands/products.update.json |  |
| `PATCH /products/{id}/barcode` | commands/products.barcode.json |  |
| `POST /products/{id}/deactivate` | commands/products.deactivate.json |  |
| `POST /products/{id}/reactivate` | commands/products.reactivate.json |  |
| `POST /categories` | commands/categories.create.json |  |
| `PATCH /categories/{id}` | commands/categories.update.json |  |
| `POST /scans` | commands/scans.create.json |  |
| `POST /scans/batch` | commands/scans.batch.json | Where offline receiving scans wait is open in Q27. The last scan shows a repeat. |
| `POST /batches/{id}/block` | commands/batches.block.json |  |
| `POST /batches/{id}/unblock` | commands/batches.unblock.json |  |
| `POST /batches/{id}/recalls` | commands/batches.recall.json |  |
| `POST /quarantine/{id}/decisions` | commands/quarantine.put-back.json | The id is the stock balance id. See point 4 in docs/api. |
| `POST /quarantine/{id}/decisions` | commands/quarantine.dispose.json | The id is the stock balance id. See point 4 in docs/api. |
| `POST /quarantine/{id}/decisions` | commands/quarantine.return-to-supplier.json | The id is the stock balance id. See point 4 in docs/api. |
| `POST /suppliers` | commands/suppliers.create.json |  |
| `PATCH /suppliers/{id}` | commands/suppliers.update.json |  |
| `POST /suppliers/{id}/deactivate` | commands/suppliers.deactivate.json |  |
| `POST /suppliers/{id}/invitations` | commands/suppliers.invite.json |  |
| `POST /supplier-invitations/{id}/resend` | commands/supplier-invitations.resend.json |  |
| `POST /supplier-invitations/{id}/cancel` | commands/supplier-invitations.cancel.json |  |
| `POST /suppliers/{id}/payments` | commands/suppliers.payments.create.json | The Idempotency-Key header waits for Q15. |
| `POST /supplier-payments/{id}/reverse` | commands/supplier-payments.reverse.json |  |
| `POST /suppliers/{id}/debit-notes` | commands/suppliers.debit-notes.create.json | Which goods may get a debit note waits for Q19. |
| `POST /purchase-orders` | commands/purchase-orders.create.json |  |
| `PATCH /purchase-orders/{id}` | commands/purchase-orders.update.json |  |
| `POST /purchase-orders/{id}/submit` | commands/purchase-orders.submit.json |  |
| `POST /purchase-orders/{id}/approve` | commands/purchase-orders.approve.json |  |
| `POST /purchase-orders/{id}/send-back` | commands/purchase-orders.send-back.json |  |
| `POST /purchase-orders/{id}/phone-response` | commands/purchase-orders.phone-accept.json |  |
| `POST /purchase-orders/{id}/phone-response` | commands/purchase-orders.phone-decline.json |  |
| `POST /purchase-orders/{id}/cancel` | commands/purchase-orders.cancel.json |  |
| `POST /purchase-orders/{id}/close` | commands/purchase-orders.close.json |  |
| `POST /purchase-orders/{id}/receipts` | commands/purchase-orders.receipts.create.json | The Idempotency-Key header waits for Q15. |
| `POST /putaways` | commands/putaways.create.json |  |
| `POST /shops` | commands/shops.create.json | The shop's home warehouse waits for Q12. |
| `PATCH /shops/{id}` | commands/shops.update.json |  |
| `PATCH /shops/{id}/credit-terms` | commands/shops.credit-terms.json |  |
| `POST /shops/{id}/deactivate` | commands/shops.deactivate.json |  |
| `POST /shops/{id}/payments` | commands/shops.payments.create.json | The Idempotency-Key header waits for Q15. |
| `POST /shop-payments/{id}/hand-in` | commands/shop-payments.hand-in.json |  |
| `POST /shop-payments/{id}/reverse` | commands/shop-payments.reverse.json |  |
| `POST /sales-orders` | commands/sales-orders.create.json |  |
| `PATCH /sales-orders/{id}` | commands/sales-orders.update.json |  |
| `POST /sales-orders/{id}/confirm` | commands/sales-orders.confirm.json |  |
| `POST /sales-orders/{id}/confirm` | commands/sales-orders.confirm-over-credit-limit.json |  |
| `POST /sales-orders/{id}/reduce` | commands/sales-orders.reduce.json |  |
| `POST /sales-orders/{id}/cancel` | commands/sales-orders.cancel.json |  |
| `POST /sales-orders/{id}/deliveries` | commands/sales-orders.deliveries.create.json |  |
| `POST /sales-orders/{id}/start-picking` | commands/sales-orders.start-picking.json |  |
| `POST /sales-orders/{id}/pack` | commands/sales-orders.pack.json |  |
| `POST /sales-orders/{id}/returns` | commands/sales-orders.returns.create.json | How the credit is matched to a bill waits for Q22. |
| `POST /pick-lines/{id}/pick` | commands/pick-lines.pick.json |  |
| `POST /pick-lines/{id}/missing` | commands/pick-lines.missing.json |  |
| `POST /pick-lines/{id}/resolve` | commands/pick-lines.resolve.json | The other action is REALLOCATE, which takes the pieces from another shelf. |
| `POST /deliveries/{id}/dispatch` | commands/deliveries.dispatch.json |  |
| `POST /deliveries/{id}/reissue-code` | commands/deliveries.reissue-code.json | Showing a code for manual sharing waits for approval (DM-45). No other response has a code. |
| `POST /deliveries/{id}/complete` | commands/deliveries.complete.json | The Idempotency-Key header waits for Q15. |
| `POST /deliveries/{id}/override` | commands/deliveries.override.json |  |
| `POST /deliveries/{id}/fail` | commands/deliveries.fail.json | The order status after a failed delivery waits for Q20. |
| `POST /deliveries/{id}/retry` | commands/deliveries.retry.json |  |
| `POST /deliveries/{id}/return` | commands/deliveries.return.json |  |
| `POST /transfers` | commands/transfers.create.json |  |
| `PATCH /transfers/{id}` | commands/transfers.update.json |  |
| `POST /transfers/{id}/send` | commands/transfers.send.json |  |
| `POST /transfers/{id}/cancel` | commands/transfers.cancel.json |  |
| `POST /transfers/{id}/receive` | commands/transfers.receive.json |  |
| `POST /stock-counts` | commands/stock-counts.create.json |  |
| `PATCH /stock-counts/{id}/lines` | commands/stock-counts.lines.json |  |
| `POST /stock-counts/{id}/submit` | commands/stock-counts.submit.json |  |
| `POST /stock-counts/{id}/lines/{lineId}/approve` | commands/stock-counts.lines.approve.json |  |
| `POST /stock-counts/{id}/lines/{lineId}/recount` | commands/stock-counts.lines.recount.json |  |
| `POST /opening/stock` | commands/opening.stock.json | Who may enter it and when it closes wait for Q10 and Q26. |
| `POST /opening/dues` | commands/opening.dues.create.json |  |
| `POST /opening/lock` | commands/opening.lock.json |  |
| `POST /assistant/presets` | commands/assistant.presets.json |  |
| `POST /assistant/questions` | commands/assistant.questions.json | What counts towards the daily limit waits for Q24. |
| `POST /company-documents` | commands/company-documents.create.json | Document answers may move to a later version. |
| `DELETE /company-documents/{id}` | commands/company-documents.delete.json |  |
| `POST /emails/{id}/resend` | commands/emails.resend.json |  |
| `POST /notifications/{id}/read` | commands/notifications.read.json |  |
| `POST /notifications/read-all` | commands/notifications.read-all.json |  |
| `POST /problem-reports` | commands/problem-reports.create.json | The status names wait for Q21. |
| `POST /problem-reports/{id}/replies` | commands/problem-reports.replies.create.json | The status names wait for Q21. |
| `POST /problem-reports/{id}/start` | commands/problem-reports.start.json | The status names wait for Q21. |
| `POST /problem-reports/{id}/solve` | commands/problem-reports.solve.json | The status names wait for Q21. |
| `POST /portal/purchase-orders/{id}/accept` | commands/portal.purchase-orders.accept.json |  |
| `POST /portal/purchase-orders/{id}/decline` | commands/portal.purchase-orders.decline.json |  |
| `PATCH /portal/purchase-orders/{id}/promised-date` | commands/portal.purchase-orders.promised-date.json | The last moment for a date change waits for Q33. |
| `POST /platform/companies/{id}/suspend` | commands/platform.companies.suspend.json |  |
| `POST /platform/companies/{id}/reactivate` | commands/platform.companies.reactivate.json |  |
| `PATCH /platform/plans/{id}` | commands/platform.plans.update.json |  |
| `PATCH /platform/settings` | commands/platform.settings.update.json |  |
| `POST /demo-imports` | commands/demo-imports.create.json |  |
| `POST /demo-imports/{id}/remove` | commands/demo-imports.remove.json | Sample rows used by real orders wait for Q28. |

Error examples are in `api/errors/`.
