import { Scene3D } from "@/modules/shared/scene3d/Scene3D";
import { Heading } from "@/modules/shared/site/Heading";
import { Mascot } from "@/modules/shared/site/Mascot";

const steps = [
  "Ship docks, crane loads the truck",
  "Truck backs into Dock 1",
  "Van takes the order out",
  "Shop and home deliveries",
];

export function JourneySection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="journey-heading"
      className="scroll-mt-20 bg-site-wash py-24"
    >
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <Heading
          id="journey-heading"
          eyebrow="Scroll the supply chain"
          lead="Scroll and the story plays: the crane lifts the container, the truck reverses into our dock, and a van carries the order to a shop and a home."
        >
          Follow one order from the ship to <span className="site-underline">a front door.</span>
        </Heading>
        <div className="mt-8 flex items-end justify-between gap-6">
          <ol className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li
                key={step}
                className="flex items-center gap-3 rounded-md bg-canvas p-4 text-caption"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-site text-canvas">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <Mascot says="Keep scrolling, I ride along!" className="hidden lg:flex" />
        </div>
      </div>
      <Scene3D
        name="journey"
        label="A crane loads a truck at the port, the truck reaches the warehouse and a van delivers to a shop and a home"
        className="mt-6 h-80 sm:h-140"
      />
    </section>
  );
}
