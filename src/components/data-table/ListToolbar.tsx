"use client";

import { ArrowUpDown, Check, ChevronDown, ListFilter } from "lucide-react";
import { useState } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Drawer, useDrawerSelector } from "@/components/reusable-components/overlays/drawer/Drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { FilterChips, type TChip } from "./FilterChips";
import { SearchField } from "./SearchField";

export type TToolbarOption = { value: string; label: string };

export type TToolbarFilter = {
  key: string;
  // The name on the button while nothing is chosen, for example "Supplier".
  label: string;
  // The first option clears the filter and has the value "".
  options: TToolbarOption[];
  value: string;
  onChange: (value: string) => void;
};

type TListToolbarProps = {
  chips?: { items: TChip[]; value: string; onChange: (value: string) => void; label: string };
  search?: { value: string; onSearch: (value: string) => void; placeholder: string };
  filters?: TToolbarFilter[];
  sort?: { options: TToolbarOption[]; value: string; onChange: (value: string) => void };
};

// Chips on top, then search, filters and sort in one strip, inside the list panel (UI-02).
export function ListToolbar(props: TListToolbarProps) {
  const { chips, search, filters, sort } = props;

  return (
    <div className="flex flex-col gap-3 border-b border-hairline-soft px-4 py-4 sm:px-6">
      {chips ? (
        <FilterChips
          chips={chips.items}
          value={chips.value}
          onChange={chips.onChange}
          label={chips.label}
        />
      ) : null}
      {search || filters || sort ? (
        <div className="flex flex-wrap items-center gap-2">
          {search ? (
            <SearchField
              value={search.value}
              onSearch={search.onSearch}
              placeholder={search.placeholder}
              className="w-full md:w-72"
            />
          ) : null}
          <div className="ml-auto flex flex-wrap items-center gap-2">
            {filters ? (
              <>
                <div className="hidden gap-2 md:flex">
                  {filters.map(({ key, ...filter }) => (
                    <ChoiceMenu key={key} {...filter} />
                  ))}
                </div>
                <FilterDrawer filters={filters} />
              </>
            ) : null}
            {sort ? (
              <ChoiceMenu
                label="Sort"
                options={sort.options}
                value={sort.value}
                onChange={sort.onChange}
                isSort
              />
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

type TChoiceMenuProps = {
  label: string;
  options: TToolbarOption[];
  value: string;
  onChange: (value: string) => void;
  isSort?: boolean;
};

function ChoiceMenu(props: TChoiceMenuProps) {
  const { label, options, value, onChange, isSort = false } = props;
  const chosen = options.find((option) => option.value === value);
  const shown = isSort ? (chosen ?? options[0])?.label : value ? chosen?.label : label;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <BaseButton variant="secondary" size="sm" className="max-w-56">
          {isSort ? <ArrowUpDown aria-hidden="true" /> : null}
          <span className="truncate">{shown ?? label}</span>
          {isSort ? null : <ChevronDown aria-hidden="true" />}
        </BaseButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-80 overflow-y-auto">
        {options.map((option) => (
          <DropdownMenuItem key={option.value} onSelect={() => onChange(option.value)}>
            <span className="flex-1">{option.label}</span>
            {option.value === value ? <Check className="size-4" aria-hidden="true" /> : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// On a phone the filters open in a drawer.
function FilterDrawer(props: { filters: TToolbarFilter[] }) {
  const { filters } = props;
  const [isOpen, setOpen] = useState(false);
  const active = filters.filter((filter) => filter.value !== "").length;

  return (
    <div className="md:hidden">
      <BaseButton variant="secondary" size="sm" onClick={() => setOpen(true)}>
        <ListFilter aria-hidden="true" />
        Filters{active ? ` (${active})` : ""}
      </BaseButton>
      <Drawer open={isOpen} onOpenChange={setOpen} initialPageId="filters">
        <Drawer.Page id="filters" title="Filters">
          <FilterFields filters={filters} />
        </Drawer.Page>
      </Drawer>
    </div>
  );
}

function FilterFields(props: { filters: TToolbarFilter[] }) {
  const { filters } = props;
  const { close } = useDrawerSelector();

  return (
    <>
      <Drawer.Body>
        {filters.map((filter) => (
          <div key={filter.key} className="flex flex-col gap-2">
            <Label htmlFor={`filter-${filter.key}`}>{filter.label}</Label>
            <Select
              id={`filter-${filter.key}`}
              value={filter.value}
              onChange={(event) => filter.onChange(event.target.value)}
            >
              {filter.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
        ))}
      </Drawer.Body>
      <Drawer.Footer>
        <BaseButton
          variant="secondary"
          onClick={() => filters.forEach((filter) => filter.onChange(""))}
        >
          Clear
        </BaseButton>
        <BaseButton onClick={close}>Show results</BaseButton>
      </Drawer.Footer>
    </>
  );
}
