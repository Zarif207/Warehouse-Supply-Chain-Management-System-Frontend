import { Link } from "@/components/navigation/Link";

export function AiSection() {
  return (
    <section
      id="ai"
      aria-labelledby="ai-heading"
      className="site-dots scroll-mt-6 bg-ink py-20 text-canvas"
    >
      <div className="mx-auto grid max-w-310 items-center gap-12 px-4 sm:px-8 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <p className="text-caption font-semibold text-site-amber">Stop 7 · The AI assistant</p>
          <h2 id="ai-heading" className="text-section">
            Ask in plain words. <span className="site-underline">Get plain answers.</span>
          </h2>
          <p className="text-lead text-border-strong">
            Ready-made questions answer straight from your data, with the time it was read. Ten
            typed questions a day. The assistant only reads: it never changes stock or orders.
          </p>
          <Link href="/contact" className="w-fit font-semibold text-site-amber">
            See the assistant in a demo →
          </Link>
        </div>
        <div className="flex flex-col gap-3 text-ink">
          <p className="w-fit self-end rounded-md rounded-br-xs bg-site px-4 py-3 text-canvas">
            What expires in the next 7 days?
          </p>
          <div className="flex flex-col gap-3 rounded-md rounded-tl-xs bg-canvas p-5 text-body-sm">
            <p className="text-muted">Two batches in Dhaka Central · data from 10:40</p>
            <p className="flex justify-between gap-3">
              Mango juice 1L · 71 bottles <strong>20 Dec</strong>
            </p>
            <p className="flex justify-between gap-3">
              Biscuits · 30 packs <strong>28 Dec</strong>
            </p>
            <p className="flex flex-wrap gap-2 text-caption-sm font-semibold">
              <span className="rounded-full border border-hairline px-3 py-1.5">
                Open expiring batches
              </span>
              <span className="rounded-full border border-hairline px-3 py-1.5">
                Suggest a transfer
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
