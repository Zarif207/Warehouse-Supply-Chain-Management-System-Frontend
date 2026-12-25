// `option` counts from 1, as on the draft sheets. Null means only a note was left.
export type TChoice = { option: number | null; note: string };
export type TChoices = Record<string, TChoice>;
