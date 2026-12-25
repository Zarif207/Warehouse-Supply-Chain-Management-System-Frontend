import { useEffect, useState } from "react";

// Stands in for a request, so every overlay shows its skeleton before the sample data.
export function useDemoLoading() {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);
  return isLoading;
}
