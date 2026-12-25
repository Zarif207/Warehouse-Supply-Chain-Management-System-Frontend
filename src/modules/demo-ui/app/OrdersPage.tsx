"use client";

import { CircleCheck, ClipboardList, Clock, Truck, TriangleAlert } from "lucide-react";
import { OrdersTable } from "../data/OrdersTable";
import { StatCards } from "../kit/Facts";
import { PanelHeading } from "../kit/Headings";
import { Panel } from "../kit/Panel";
import { RequestStockButton } from "../overlays/RequestStockModal";
import { ScreenHeader } from "./ScreenHeader";

export function OrdersPage() {
  return (
    <>
      <ScreenHeader
        icon={ClipboardList}
        tone="blue"
        title="Purchase orders"
        below="What City Traders buys, from draft to delivered"
        actions={<RequestStockButton />}
      />
      <Panel>
        <StatCards
          items={[
            { icon: Clock, tone: "amber", label: "Wait for approval", value: "2" },
            { icon: Truck, tone: "blue", label: "On the way", value: "3" },
            { icon: TriangleAlert, tone: "red", label: "Declined", value: "1" },
            { icon: CircleCheck, tone: "green", label: "Received", value: "5" },
          ]}
        />
        <div className="border-t border-hairline-soft pt-6">
          <PanelHeading title="All orders" count={14} />
        </div>
        <OrdersTable />
      </Panel>
    </>
  );
}
