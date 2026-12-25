import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { Link } from "@/components/navigation/Link";
import { BaseImage } from "@/components/reusable-components/images/BaseImage";

// The signed-out pages are one family (UI-29). Below 1024px the picture half disappears and the
// logo stands above the form.

type TFrameProps = {
  children: ReactNode;
};

function HomeLogo(props: { tone?: "light" | "dark" }) {
  return (
    <Link href="/" aria-label="StockFlow home" className="w-fit rounded-full">
      <Logo tone={props.tone} />
    </Link>
  );
}

function FormColumn(props: TFrameProps) {
  return (
    <section className="flex min-w-0 flex-1 flex-col px-5 py-6 sm:px-10">
      <div className="lg:hidden">
        <HomeLogo />
      </div>
      <div className="m-auto flex w-full max-w-md flex-col gap-6 py-8">{props.children}</div>
    </section>
  );
}

type TPictureFrameProps = TFrameProps & {
  // A card floating at the foot of the warehouse picture.
  note: ReactNode;
};

// The warehouse picture beside the form: sign up, new password and invitation.
export function PictureFrame(props: TPictureFrameProps) {
  const { children, note } = props;

  return (
    <main className="flex min-h-dvh bg-canvas lg:p-5">
      <aside className="relative hidden w-1/2 shrink-0 overflow-hidden rounded-lg bg-picture lg:block">
        <BaseImage
          src="/website/warehouse.jpg"
          alt=""
          sizes="50vw"
          priority
          className="absolute inset-0 bg-transparent mix-blend-multiply"
        />
        <div className="absolute top-7 left-7 rounded-full bg-canvas py-2 pr-5 pl-2">
          <HomeLogo />
        </div>
        <div className="absolute inset-x-7 bottom-7 rounded-lg bg-canvas px-7 py-6 shadow-float">
          {note}
        </div>
      </aside>
      <FormColumn>{children}</FormColumn>
    </main>
  );
}

type TYardFrameProps = TFrameProps & {
  headline: string;
  line: string;
};

// The form on white, the yard on dark: log in and forgot password.
export function YardFrame(props: TYardFrameProps) {
  const { children, headline, line } = props;

  return (
    <main className="flex min-h-dvh bg-canvas">
      <section className="flex min-w-0 flex-1 flex-col px-5 py-6 sm:px-12 sm:py-9">
        <HomeLogo />
        <div className="m-auto flex w-full max-w-md flex-col gap-6 py-8">{children}</div>
      </section>
      <aside className="dot-ground hidden w-1/2 shrink-0 flex-col justify-between gap-8 overflow-hidden p-10 text-canvas lg:flex xl:p-16">
        <div className="flex flex-col gap-3">
          <p className="max-w-xl text-4xl font-bold text-balance xl:text-5xl">{headline}</p>
          <p className="max-w-lg text-body-md text-border-strong">{line}</p>
        </div>
        <BaseImage
          src="/website/overview.svg"
          alt=""
          sizes="50vw"
          unoptimized
          priority
          className="mx-auto aspect-4/3 w-full max-w-2xl bg-transparent"
          imageClassName="object-contain"
        />
      </aside>
    </main>
  );
}

type TCardFrameProps = TFrameProps & {
  // The line under the card, such as "Confirmed already? Log in".
  below?: ReactNode;
};

// One card in the middle of the dark ground: confirm the email.
export function CardFrame(props: TCardFrameProps) {
  const { children, below } = props;

  return (
    <main className="dot-ground flex min-h-dvh flex-col items-center justify-center gap-6 px-4 py-8">
      <HomeLogo tone="dark" />
      <div className="w-full max-w-md rounded-lg bg-canvas px-6 py-8 text-ink sm:px-9">
        {children}
      </div>
      {below ? <div className="text-body-sm text-border-strong">{below}</div> : null}
    </main>
  );
}

type TStoryFrameProps = TFrameProps & {
  story: ReactNode;
  // What the dark half says, in one line, on a phone.
  phoneLine: string;
};

// The story on dark, the form on white: create the company.
export function StoryFrame(props: TStoryFrameProps) {
  const { children, story, phoneLine } = props;

  return (
    <main className="flex min-h-dvh bg-canvas">
      <aside className="dot-ground hidden w-2/5 shrink-0 flex-col justify-between gap-8 p-12 text-canvas lg:flex xl:p-16">
        <HomeLogo tone="dark" />
        {story}
      </aside>
      <section className="flex min-w-0 flex-1 flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between gap-3 lg:hidden">
          <HomeLogo />
          <p className="rounded-full bg-ink px-3 py-1.5 text-micro text-canvas">{phoneLine}</p>
        </div>
        <div className="m-auto flex w-full max-w-lg flex-col gap-6 py-8">{children}</div>
      </section>
    </main>
  );
}
