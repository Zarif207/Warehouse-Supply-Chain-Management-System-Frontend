// The four shelf states of the PRD warehouse map. Every state also has a text label in the UI.
export type TShelfState = "empty" | "in-use" | "expiring" | "blocked";

export type TShelf = {
  id: string;
  code: string;
  state: TShelfState;
  pieces: number;
};

export type TRack = {
  id: string;
  code: string;
  shelves: TShelf[];
};

export type TZone = {
  id: string;
  name: string;
  racks: TRack[];
};

export type TWarehouse = {
  id: string;
  name: string;
  city: string;
  address: string;
  managers: string[];
  // BDT value of the good stock held here.
  stockValue: number;
  staffOnShift: number;
  zones: TZone[];
  // A warehouse added on screen has no saved record yet, so it has no details page.
  hasDetails: boolean;
};

export type TWarehouseFormValues = Pick<TWarehouse, "name" | "city" | "address">;
