import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";

type TFinalCtaSectionProps = {
  trialDays: number;
};

export function FinalCtaSection(props: TFinalCtaSectionProps) {
  const { trialDays } = props;

  return (
    <section aria-labelledby="cta-heading" className="border-t border-hairline">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-20 text-center sm:px-6">
        <h2 id="cta-heading" className="max-w-2xl text-display-lg">
          Start your {trialDays}-day free trial
        </h2>
        <p className="max-w-xl text-body-md text-muted">
          Register with your email address or a Google account, add your company name and start
          right away.
        </p>
        <Button asChild>
          <Link href="/register-company">Start free trial</Link>
        </Button>
      </div>
    </section>
  );
}
