import { useEffect, useState } from "react";

export function useDebounce(nilai, ms = 300) {
  const [tertunda, setTertunda] = useState(nilai);
  useEffect(() => {
    const id = setTimeout(() => setTertunda(nilai), ms);
    return () => clearTimeout(id);
  }, [nilai, ms]);
  return tertunda;
}
