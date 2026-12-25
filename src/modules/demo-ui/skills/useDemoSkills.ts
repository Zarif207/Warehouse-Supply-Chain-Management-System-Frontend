import { useCallback, useEffect, useState } from "react";

export type TSkill = { name: string; level: number };

// Stands in for a query: the rows arrive late, so the loading state can be reviewed.
export function useDemoSkills() {
  const [skills, setSkills] = useState<TSkill[]>(sampleSkills);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isLoading) return;
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, [isLoading]);

  const reload = useCallback(() => setIsLoading(true), []);
  const save = (skill: TSkill, previousName?: string) =>
    setSkills((current) =>
      previousName
        ? current.map((item) => (item.name === previousName ? skill : item))
        : [...current, skill],
    );
  const remove = (name: string) =>
    setSkills((current) => current.filter((item) => item.name !== name));

  return { skills, isLoading, reload, save, remove };
}

const sampleSkills: TSkill[] = [
  { name: "Cycle counting", level: 5 },
  { name: "Forklift driving", level: 8 },
];
