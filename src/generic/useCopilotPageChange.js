import { useEffect, useRef } from 'react';

/**
 * TELS Copilot changes a Studio page through the page's own requests, then fires a window event naming what changed
 * (`tels:certificates-changed`, …). `reload` runs on any of `events`, so the page shows the change at once; setting
 * `detail.refreshed` tells the Copilot it need not ask for a page reload.
 */
const useCopilotPageChange = (events, reload) => {
  const latest = useRef(reload);
  latest.current = reload;
  const names = [].concat(events).join(' ');
  useEffect(() => {
    const onChange = (event) => {
      if (event.detail && typeof event.detail === 'object') { event.detail.refreshed = true; }
      latest.current(event);
    };
    const list = names.split(' ');
    list.forEach((name) => window.addEventListener(name, onChange));
    return () => list.forEach((name) => window.removeEventListener(name, onChange));
  }, [names]);
};

export default useCopilotPageChange;
