const bdt = new Intl.NumberFormat("en-BD", {
  style: "currency",
  currency: "BDT",
  currencyDisplay: "code",
  maximumFractionDigits: 0,
});

const count = new Intl.NumberFormat("en-BD");

export function formatBdt(value: number) {
  return bdt.format(value).replace(/\s/g, " ");
}

export function formatCount(value: number) {
  return count.format(value);
}
