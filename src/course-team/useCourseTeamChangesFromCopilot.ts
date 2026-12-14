import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { courseTeamQueryKeys } from './data/apiHooks';

/**
 * TELS Copilot adds people to the course team or changes their role through the page's own request and says so
 * with the window event `tels:course-team-changed`. The page loads the team again, so the change shows at once;
 * setting `detail.refreshed` tells the Copilot it need not ask for a page reload.
 */
export const TEAM_CHANGED = 'tels:course-team-changed';

export const useCourseTeamChangesFromCopilot = (courseId: string) => {
  const queryClient = useQueryClient();
  useEffect(() => {
    const onChange = (event: Event) => {
      const { detail } = event as CustomEvent<{ refreshed?: boolean; }>;
      if (detail && typeof detail === 'object') { detail.refreshed = true; }
      queryClient.invalidateQueries({ queryKey: courseTeamQueryKeys.courseTeam(courseId) });
    };
    window.addEventListener(TEAM_CHANGED, onChange);
    return () => window.removeEventListener(TEAM_CHANGED, onChange);
  }, [courseId, queryClient]);
};
