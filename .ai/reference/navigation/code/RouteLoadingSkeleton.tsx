import { Skeleton } from "@/components/ui/skeleton";

type Props = {
	variant?: "overview" | "table" | "chat" | "detail";
};

const TILE_COUNT = 4;
const ROW_COUNT = 6;
const CHAT_ROW_COUNT = 7;
const DETAIL_ROW_COUNT = 5;

function OverviewSkeleton() {
	return (
		<>
			<section className="flex flex-col gap-6 rounded-2xl bg-card p-6">
				<div className="flex items-center justify-between gap-4">
					<Skeleton className="h-8 w-40" />
					<Skeleton className="h-12 w-32 rounded-full" />
				</div>
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
					{Array.from({ length: TILE_COUNT }, (_, index) => (
						<Skeleton key={index} className="h-[124px] rounded-2xl" />
					))}
				</div>
			</section>
			<section className="flex flex-col gap-4 rounded-2xl bg-card p-6">
				<Skeleton className="h-8 w-48" />
				{Array.from({ length: ROW_COUNT - 2 }, (_, index) => (
					<Skeleton key={index} className="h-14 w-full rounded-xl" />
				))}
			</section>
		</>
	);
}

function TableSkeleton() {
	return (
		<section className="flex flex-col gap-4 rounded-2xl bg-card p-6">
			<div className="flex items-center justify-between gap-4">
				<Skeleton className="h-8 w-48" />
				<Skeleton className="h-12 w-56 rounded-full" />
			</div>
			<Skeleton className="h-12 w-full rounded-xl" />
			{Array.from({ length: ROW_COUNT + 2 }, (_, index) => (
				<Skeleton key={index} className="h-14 w-full rounded-xl" />
			))}
		</section>
	);
}

function ChatSkeleton() {
	return (
		<section className="grid min-h-[calc(100vh-10rem)] grid-cols-1 gap-4 rounded-2xl bg-card p-6 md:grid-cols-[320px_1fr]">
			<div className="flex flex-col gap-3">
				<Skeleton className="h-12 w-full rounded-full" />
				{Array.from({ length: CHAT_ROW_COUNT }, (_, index) => (
					<Skeleton key={index} className="h-16 w-full rounded-xl" />
				))}
			</div>
			<Skeleton className="hidden h-full min-h-96 w-full rounded-2xl md:block" />
		</section>
	);
}

function DetailSkeleton() {
	return (
		<>
			<section className="flex flex-col gap-4 rounded-2xl bg-card p-6">
				<div className="flex items-center justify-between gap-4">
					<Skeleton className="h-8 w-56" />
					<Skeleton className="h-12 w-36 rounded-full" />
				</div>
				<Skeleton className="h-5 w-72" />
			</section>
			<div className="grid grid-cols-1 gap-6 xl:grid-cols-[2fr_1fr]">
				<section className="flex flex-col gap-4 rounded-2xl bg-card p-6">
					<Skeleton className="h-7 w-40" />
					{Array.from({ length: DETAIL_ROW_COUNT }, (_, index) => (
						<Skeleton key={index} className="h-14 w-full rounded-xl" />
					))}
				</section>
				<section className="flex flex-col gap-4 rounded-2xl bg-card p-6">
					<Skeleton className="h-7 w-32" />
					{Array.from({ length: DETAIL_ROW_COUNT - 2 }, (_, index) => (
						<Skeleton key={index} className="h-12 w-full rounded-xl" />
					))}
				</section>
			</div>
		</>
	);
}

const VARIANTS = {
	overview: OverviewSkeleton,
	table: TableSkeleton,
	chat: ChatSkeleton,
	detail: DetailSkeleton,
} as const;

export function RouteLoadingSkeleton(props: Props) {
	const { variant = "overview" } = props;
	const Variant = VARIANTS[variant];

	return (
		<div aria-busy="true" className="flex flex-col gap-6">
			<Variant />
		</div>
	);
}
