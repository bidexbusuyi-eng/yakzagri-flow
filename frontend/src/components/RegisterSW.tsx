import { useEffect, useState } from "react";
import {
  activateWaitingWorker,
  registerServiceWorker,
  SW_UPDATE_AVAILABLE_EVENT,
} from "../lib/register-sw";

export default function RegisterSW() {
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);

  useEffect(() => {
    registerServiceWorker((waiting) => setWaitingWorker(waiting));

    const handleUpdate = (event: Event) => {
      const detail = (event as CustomEvent<{ waiting?: ServiceWorker }>).detail;
      if (detail?.waiting) {
        setWaitingWorker(detail.waiting);
      }
    };

    window.addEventListener(SW_UPDATE_AVAILABLE_EVENT, handleUpdate);
    return () => window.removeEventListener(SW_UPDATE_AVAILABLE_EVENT, handleUpdate);
  }, []);

  if (!waitingWorker) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-lg bg-slate-900 px-4 py-3 text-sm text-white shadow-lg"
    >
      <span>A new version is available.</span>
      <button
        type="button"
        onClick={() => {
          activateWaitingWorker(waitingWorker);
          setWaitingWorker(null);
        }}
        className="rounded bg-emerald-500 px-3 py-1 font-medium text-slate-900 hover:bg-emerald-400"
      >
        Refresh now
      </button>
    </div>
  );
}
