export type TActivityEntry = {
  id: string;
  // Bangladesh time without a zone, such as "2026-12-19T10:42".
  at: string;
  personName: string;
  // Role at the time of the change, such as "Manager" or "Staff · SR".
  personRole: string;
  action: string;
  detail: string;
  // Empty means the change belongs to the whole company, such as a permission.
  warehouseName: string;
};

export type TActivityDay = "today" | "yesterday" | "week";

export type TActivityFilters = {
  search: string;
  warehouse: string;
  person: string;
  day: TActivityDay;
};
