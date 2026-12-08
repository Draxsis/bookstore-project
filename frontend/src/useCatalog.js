import { useEffect, useState } from "react";
import { catalog, errorMessage } from "./catalog";

export default function useCatalog(id) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const request = id ? catalog.get(id, controller.signal) : catalog.list(controller.signal);

    request.then((data) => {
      if (!controller.signal.aborted) setResult({ id, attempt, data });
    }).catch((error) => {
      if (!controller.signal.aborted) setResult({ id, attempt, error: errorMessage(error) });
    });

    return () => controller.abort();
  }, [id, attempt]);

  const current = result?.id === id && result?.attempt === attempt ? result : null;
  return { ...current, loading: !current, retry: () => setAttempt((previous) => previous + 1) };
}