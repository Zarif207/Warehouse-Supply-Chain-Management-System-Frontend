import type { TComboboxOption } from "../kit/Combobox";

export const suppliers: TComboboxOption[] = [
  { value: "meghna", label: "Meghna Beverages", detail: "Juice and water" },
  { value: "padma", label: "Padma Foods", detail: "Biscuits and noodles" },
  { value: "surma", label: "Surma Rice Mill", detail: "Rice" },
  { value: "sylhet", label: "Sylhet Tea House", detail: "Tea" },
  { value: "karim", label: "Karim Soap Works", detail: "Soap and washing powder" },
  {
    value: "jamuna",
    label: "Jamuna Consumer Products and Distribution Limited",
    detail: "Mixed goods",
  },
  { value: "teesta", label: "Teesta Dairy", detail: "Milk powder" },
  { value: "rupsha", label: "Rupsha Oil", detail: "Cooking oil" },
];

export const areas: TComboboxOption[] = [
  "Banani",
  "Dhanmondi",
  "Gulshan",
  "Lalbagh",
  "Mirpur",
  "Mohammadpur",
  "Motijheel",
  "Tejgaon",
  "Uttara",
].map((label) => ({ value: label, label }));
