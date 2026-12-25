// While printing, only the part marked `data-print="sheet"` is visible, so the paper comes out
// without the menu and the buttons around it. Render this once on the page that can be printed.
const printCss = `@media print {
  body * { visibility: hidden; }
  [data-print="sheet"], [data-print="sheet"] * { visibility: visible; }
  [data-print="sheet"] { position: absolute; top: 0; left: 0; right: 0; border: 0; box-shadow: none; }
  [data-print="skip"] { display: none; }
}`;

export function PrintSheetStyle() {
  return <style>{printCss}</style>;
}
