# StockFlow domain

## Workflow
Supplier > Purchase Order > Goods Receiving > Quality Inspection > Putaway > Inventory > Sales Order > Stock Reservation > Picking > Packing > Dispatch. Transfers, stock adjustments, alerts and reports support this flow.

## MVP roles and actions
- **Platform Admin:** manage companies, plans and limits; activate or suspend workspaces.
- **Company Owner:** manage company settings; create warehouses; assign managers; invite staff and roles; view company-wide reports.
- **Warehouse Manager:** manage zones, racks, bins, SKUs, suppliers and customers; run purchase orders, receiving, quality checks, putaway, sales orders, reservations, transfers, picking/packing/dispatch assignments, stock counts, discrepancies and alerts.
- **Warehouse Staff:** complete assigned tasks; receive, inspect, put away, pick, pack, dispatch, transfer, count stock and report exceptions.

Suppliers and customers are business records in the MVP, not user accounts. Visitors can view public pages and register a company.

## Later roles
Platform Super Admin; Company Admin; Procurement Manager; Inventory Manager; Sales & Order Manager; Goods Receiving Staff; Quality Control Inspector; Picking Staff; Packing Staff; Dispatch Staff; Finance Manager; Inventory Auditor; Supplier; Customer.

## Core modules
Company/Users/Permissions; Warehouse & Storage Locations; Product Catalog; Suppliers & Customers; Inventory Engine & Stock Movement Ledger; Purchase Orders; Receiving, Quality Check & Putaway; Sales Orders & Stock Reservation; Picking, Packing & Dispatch; Warehouse Transfers; Stock Counts, Adjustments & Audit.

## System behavior
Inventory updates create stock movements and audit history. Prevent overselling. Surface alerts for actionable exceptions.

## Glossary
- **PO:** Purchase Order.
- **GRN:** Goods Received Note, the record of received goods.
- **SKU:** Stock Keeping Unit, a product identifier.
- **Putaway:** moving checked goods into assigned storage locations.
- **Reservation:** stock allocated to an order but not yet dispatched.
- **Bin / rack / zone:** storage location / shelving structure / warehouse area.
- **On-hand:** physically recorded stock; **reserved:** allocated stock; **available:** on-hand minus reserved stock.
