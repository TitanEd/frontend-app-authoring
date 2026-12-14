import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { fetchCourseHandoutsQuery, fetchCourseUpdatesQuery } from './data/thunk';

/**
 * TELS Copilot posts or changes course updates and handouts through the page's own requests and says so with the
 * window event `tels:course-updates-changed`. The page loads both again, so the change shows at once; setting
 * `detail.refreshed` tells the Copilot it need not ask for a page reload.
 */
export const UPDATES_CHANGED = 'tels:course-updates-changed';

export const useUpdatesChangesFromCopilot = (courseId) => {
  const dispatch = useDispatch();
  useEffect(() => {
    const onChange = (event) => {
      if (event.detail && typeof event.detail === 'object') { event.detail.refreshed = true; }
      dispatch(fetchCourseUpdatesQuery(courseId));
      dispatch(fetchCourseHandoutsQuery(courseId));
    };
    window.addEventListener(UPDATES_CHANGED, onChange);
    return () => window.removeEventListener(UPDATES_CHANGED, onChange);
  }, [courseId, dispatch]);
};
