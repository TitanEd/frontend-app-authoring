import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';

/**
 * TELS Copilot saves the grading policy through the page's own API and says so with the window event
 * `tels:grading-changed`. The page loads the policy again, so the new grade ranges, grace period and assignment
 * types show at once. `resetDataRef` is the page's own reset flag: the grade bar takes the loaded ranges only when
 * it is set (as after "Cancel"). Setting `detail.refreshed` tells the Copilot it need not ask for a page reload.
 */
export const GRADING_CHANGED = 'tels:grading-changed';

export const useGradingChangesFromCopilot = (courseId, resetDataRef) => {
  const queryClient = useQueryClient();
  useEffect(() => {
    const onChange = (event) => {
      if (event.detail && typeof event.detail === 'object') { event.detail.refreshed = true; }
      if (resetDataRef) { resetDataRef.current = true; } // eslint-disable-line no-param-reassign
      queryClient.invalidateQueries({ queryKey: ['gradingSettings', courseId] });
    };
    window.addEventListener(GRADING_CHANGED, onChange);
    return () => window.removeEventListener(GRADING_CHANGED, onChange);
  }, [courseId, queryClient, resetDataRef]);
};
