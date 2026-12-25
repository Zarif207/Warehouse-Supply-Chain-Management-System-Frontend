"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ChooseSection } from "../choose/ChooseSection";
import { OpeningStockSection } from "../screens/sections/OpeningStockSection";
import { TeamSection } from "../screens/sections/TeamSection";
import { WorkspaceSection } from "../screens/sections/WorkspaceSection";
import { AppFrame } from "./AppFrame";
import { DashboardPage } from "./DashboardPage";
import { InvitationPage } from "./InvitationPage";
import { OrderPage } from "./OrderPage";
import { OrdersPage } from "./OrdersPage";
import { PartsSection } from "./PartsSection";

const DesignRules = dynamic(() => import("./DesignRules").then((file) => file.DesignRules));

// One page: every screen in the order people use them, then the parts they are made of.
export function DemoHomeLayout() {
  const [isRulesOpen, setIsRulesOpen] = useState(false);
  return (
    <AppFrame>
      <h1 className="sr-only">StockFlow demo</h1>
      <Screen id="choose">
        <ChooseSection />
      </Screen>
      <Screen id="dashboard">
        <DashboardPage />
      </Screen>
      <Screen id="orders">
        <OrdersPage />
      </Screen>
      <Screen id="order">
        <OrderPage />
      </Screen>
      <Screen id="team">
        <TeamSection />
      </Screen>
      <Screen id="invitation">
        <InvitationPage />
      </Screen>
      <Screen id="companies">
        <WorkspaceSection />
      </Screen>
      <Screen id="opening-stock">
        <OpeningStockSection />
      </Screen>
      <Screen id="parts">
        <PartsSection />
      </Screen>
      <div className="flex justify-center">
        <BaseButton
          variant="soft"
          aria-expanded={isRulesOpen}
          onClick={() => setIsRulesOpen(!isRulesOpen)}
        >
          {isRulesOpen ? "Hide the design rules" : "Show the design rules"}
        </BaseButton>
      </div>
      {isRulesOpen ? <DesignRules /> : null}
    </AppFrame>
  );
}

function Screen(props: { id: string; children: ReactNode }) {
  return (
    <section id={props.id} data-screen className="flex scroll-mt-24 flex-col gap-6">
      {props.children}
    </section>
  );
}
