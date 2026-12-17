"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { POLISHED } from "@/lib/theme/polish/polishedBaseline";
import { cn } from "@/lib/utils";

type Option = {
	value: string;
	label: string;
};

type Props = {
	options: Option[];
	value: string;
	onChange: (value: string) => void;
	placeholder: string;
	hasError?: boolean;
	isLoading?: boolean;
	id?: string;
};

export function SelectDropdownField(props: Props) {
	const { options, value, onChange, placeholder, hasError, isLoading, id } = props;
	const [isOpen, setIsOpen] = useState(false);
	const rootRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!isOpen) return;

		function handlePointerDown(event: PointerEvent) {
			if (rootRef.current?.contains(event.target as Node)) return;
			setIsOpen(false);
		}

		document.addEventListener("pointerdown", handlePointerDown);
		return () => document.removeEventListener("pointerdown", handlePointerDown);
	}, [isOpen]);

	const selected = options.find((option) => option.value === value);

	function handleSelect(next: string) {
		onChange(next);
		setIsOpen(false);
	}

	return (
		<div ref={rootRef} className="relative">
			<button
				id={id}
				type="button"
				aria-haspopup="listbox"
				aria-expanded={isOpen}
				onClick={() => setIsOpen((prev) => !prev)}
				className={cn(
					"flex h-13 w-full cursor-pointer items-center rounded-full border-[1.5px] bg-card pr-11 pl-4 text-left font-proxima-nova text-base shadow-xs",
					"focus:outline-none",
					hasError ? "border-destructive" : "border-input focus:border-primary",
					selected ? "text-foreground" : "text-muted-foreground",
				)}
			>
				<span className="truncate">{selected?.label ?? placeholder}</span>
			</button>
			<ChevronDown
				aria-hidden
				className={cn(
					"pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground transition-transform duration-200 ease-out",
					isOpen && "rotate-180",
				)}
			/>

			{isOpen && (
				<div
					role="listbox"
					className={cn(
						POLISHED.menuPanel,
						POLISHED.menuList,
						"absolute top-full left-0 z-20 mt-1.5 max-h-64 w-full overflow-y-auto overscroll-contain border bg-popover",
					)}
				>
					{isLoading && options.length === 0 && (
						<p className={cn(POLISHED.menuItem, "font-proxima-nova text-muted-foreground")}>…</p>
					)}
					{options.map((option) => {
						const isPicked = option.value === value;

						return (
							<button
								key={option.value}
								type="button"
								role="option"
								aria-selected={isPicked}
								onClick={() => handleSelect(option.value)}
								className={cn(
									POLISHED.menuItem,
									"flex w-full cursor-pointer items-center justify-between gap-2 text-left font-proxima-nova transition-colors",
									isPicked
										? "bg-primary-subtle font-semibold text-primary"
										: "text-foreground hover:bg-muted",
								)}
							>
								<span className="truncate">{option.label}</span>
								{isPicked && <Check aria-hidden className="size-4 shrink-0 text-primary" />}
							</button>
						);
					})}
				</div>
			)}
		</div>
	);
}
