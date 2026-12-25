import { NotFoundState } from "@/components/NotFoundState";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center">
      <NotFoundState title="Page not found" backHref="/" backLabel="Go to home" />
    </main>
  );
}
