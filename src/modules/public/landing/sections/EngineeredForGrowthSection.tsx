import { DashboardPreview } from "@/modules/public/landing/previews/DashboardPreview";
import { PhonePreview } from "@/modules/public/landing/previews/PhonePreview";
import { Highlight, SectionHeading } from "@/modules/public/ui/SectionHeading";

export function EngineeredForGrowthSection() {
  return (
    <section className="overflow-clip bg-canvas py-20 lg:py-24">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <SectionHeading
          isCentered
          eyebrow="Engineered for growth"
          title={
            <>
              Meet the warehouse software that <Highlight>keeps up</Highlight> with you
            </>
          }
        />
        <div aria-hidden="true" className="relative mx-auto mt-12 max-w-5xl lg:pb-10">
          <DashboardPreview />
          <PhonePreview
            className="absolute bottom-0 left-0 hidden lg:block"
            tasks={[
              { count: "228", label: "To be packed", tone: "primary" },
              { count: "6", label: "To be shipped", tone: "primary" },
              { count: "10", label: "To be delivered", tone: "highlight" },
              { count: "474", label: "To be paid", tone: "success" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
