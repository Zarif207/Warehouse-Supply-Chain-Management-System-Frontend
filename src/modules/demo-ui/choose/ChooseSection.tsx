import { ArrowDown, Images } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ErrorState } from "@/components/ErrorState";
import { Select } from "@/components/ui/select";
import { ScreenHeader } from "../app/ScreenHeader";
import { PanelHeading } from "../kit/Headings";
import { Panel } from "../kit/Panel";
import { draftModules, draftScreens, type TDraftModule } from "./screens.data";
import { ScreenChoice } from "./ScreenChoice";
import { useChoices, type TChoicesState } from "./useChoices";

// Every StockFlow screen, module by module, each with its drawings to choose from.
export function ChooseSection() {
  const state = useChoices();
  const isChosen = (id: string) => state.read(id).option !== null;
  const chosen = draftScreens.filter((screen) => isChosen(screen.id)).length;
  const next = draftScreens.find((screen) => !isChosen(screen.id));

  return (
    <>
      <ScreenHeader
        icon={Images}
        tone="pink"
        title="Choose your screens"
        below={`${draftScreens.length} screens in ${draftModules.length} modules. Click a picture to see it large.`}
      />
      <div className="z-5 flex flex-wrap items-center gap-3 rounded-lg bg-canvas p-3 shadow-float sm:pl-8 lg:sticky lg:top-20">
        <span className="mr-auto text-title-md tabular-nums" aria-live="polite">
          {state.isReady ? `${chosen} of ${draftScreens.length} chosen` : "Reading your choices"}
        </span>
        <Select
          aria-label="Go to a module"
          value=""
          onChange={(event) => scrollTo(`module-${event.target.value}`)}
          className="w-auto min-w-56"
        >
          <option value="">Go to a module</option>
          {draftModules.map((module) => (
            <option key={module.id} value={module.id}>
              {module.name} ({module.screens.filter((screen) => isChosen(screen.id)).length} of{" "}
              {module.screens.length})
            </option>
          ))}
        </Select>
        <BaseButton
          disabled={!state.isReady || !next}
          onClick={() => next && scrollTo(`choose-${next.id}`)}
        >
          <ArrowDown aria-hidden="true" />
          Next to choose
        </BaseButton>
      </div>
      {state.hasFailed ? (
        <Panel>
          <ErrorState title="Your saved choices did not load" onRetry={() => location.reload()} />
        </Panel>
      ) : (
        draftModules.map((module) => <Module key={module.id} module={module} state={state} />)
      )}
    </>
  );
}

function Module(props: { module: TDraftModule; state: TChoicesState }) {
  const { module, state } = props;
  const chosen = module.screens.filter((screen) => state.read(screen.id).option !== null).length;
  return (
    <Panel id={`module-${module.id}`} className="scroll-mt-44">
      <PanelHeading
        title={module.name}
        actions={
          <span className="text-body-md text-muted tabular-nums">
            {chosen} of {module.screens.length} chosen
          </span>
        }
      />
      <ul className="-my-8 flex flex-col divide-y divide-hairline-soft">
        {module.screens.map((screen) => (
          <ScreenChoice
            key={screen.id}
            screen={screen}
            choice={state.read(screen.id)}
            onSave={state.save}
          />
        ))}
      </ul>
    </Panel>
  );
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView();
}
