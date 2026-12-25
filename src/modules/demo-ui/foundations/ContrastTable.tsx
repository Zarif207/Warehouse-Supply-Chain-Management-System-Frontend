"use client";

import { useEffect, useState } from "react";
import { Status } from "../kit/Status";

// `minimum` is WCAG 2.2 AA: 4.5 for text, 3 for the edge of a control.
const pairs = [
  { name: "Ink on a panel", front: "ink", back: "canvas", minimum: 4.5 },
  { name: "Muted on a panel", front: "muted", back: "canvas", minimum: 4.5 },
  { name: "Muted on the page", front: "muted", back: "surface-soft", minimum: 4.5 },
  { name: "Muted on an inset", front: "muted", back: "surface-strong", minimum: 4.5 },
  { name: "Main button", front: "on-primary", back: "primary", minimum: 4.5 },
  { name: "Delete button", front: "on-danger", back: "danger", minimum: 4.5 },
  { name: "Problem", front: "error-strong", back: "error-soft", minimum: 4.5 },
  { name: "Waiting", front: "warning", back: "warning-soft", minimum: 4.5 },
  { name: "Done", front: "success", back: "canvas", minimum: 4.5 },
  { name: "Field border", front: "field-border", back: "canvas", minimum: 3 },
];

// Reads the live tokens, so the numbers cannot drift from the theme.
export function ContrastTable() {
  const [ratios, setRatios] = useState<number[]>([]);

  useEffect(() => {
    const lab = document.querySelector("[data-ui-lab]");
    if (!lab) return;
    const measure = () => setRatios(pairs.map((pair) => getRatio(pair.front, pair.back)));
    measure();
    const observer = new MutationObserver(measure);
    observer.observe(lab, { attributes: true, attributeFilter: ["data-ui-lab"] });
    return () => observer.disconnect();
  }, []);

  return (
    <table className="w-full self-start text-left text-body-sm">
      <thead className="border-b border-hairline text-muted">
        <tr>
          <th className="py-2 text-caption">Pair</th>
          <th className="py-2 text-right text-caption">Ratio</th>
          <th className="py-2 pl-6 text-caption">AA</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-hairline-soft">
        {pairs.map((pair, index) => {
          const ratio = ratios[index];
          return (
            <tr key={pair.name}>
              <td className="py-2">{pair.name}</td>
              <td className="py-2 text-right tabular-nums">{ratio ? ratio.toFixed(2) : "–"}</td>
              <td className="py-2 pl-6">
                {ratio ? (
                  <Status tone={ratio >= pair.minimum ? "done" : "problem"}>
                    {ratio >= pair.minimum ? "Passes" : "Fails"} {pair.minimum}
                  </Status>
                ) : null}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function getRatio(front: string, back: string) {
  const [a, b] = [getLuminance(front), getLuminance(back)];
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function getLuminance(token: string) {
  const styles = getComputedStyle(document.documentElement);
  const hex = styles.getPropertyValue(`--color-${token}`).trim().replace("#", "");
  const full = hex.length === 3 ? [...hex].map((digit) => digit + digit).join("") : hex;
  const [red = 0, green = 0, blue = 0] = [0, 2, 4]
    .map((start) => parseInt(full.slice(start, start + 2), 16) / 255)
    .map((value) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}
