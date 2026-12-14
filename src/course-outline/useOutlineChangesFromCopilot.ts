import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { getCourseOutlineIndex } from './data/api';
import { fetchOutlineIndexSuccess, updateCourseActions, updateStatusBar } from './data/slice';

/**
 * TELS Copilot builds outlines through Studio's own requests and says so with this window event after each
 * section. The outline loads itself again quietly (no loading screen), so it grows on screen as the Copilot works,
 * and the newest section is brought into view. Setting `detail.refreshed` tells the Copilot it need not ask for a
 * page reload.
 */
export const OUTLINE_CHANGED = 'tels:outline-changed';
const MIN_GAP_MS = 700;

const showNewest = () => {
  const cards = document.querySelectorAll('[data-testid="section-card"]');
  cards[cards.length - 1]?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
};

export const useOutlineChangesFromCopilot = (courseId: string) => {
  const dispatch = useDispatch();
  useEffect(() => {
    let last = 0;
    let timer: number | undefined;
    let active = true;
    let scroll = false;
    const reload = async () => {
      timer = undefined;
      last = Date.now();
      try {
        const outlineIndex = await getCourseOutlineIndex(courseId);
        if (!active) { return; }
        const { courseReleaseDate, courseStructure } = outlineIndex;
        dispatch(fetchOutlineIndexSuccess(outlineIndex));
        dispatch(updateStatusBar({
          courseReleaseDate,
          highlightsEnabledForMessaging: courseStructure.highlightsEnabledForMessaging,
          videoSharingOptions: courseStructure.videoSharingOptions,
          videoSharingEnabled: courseStructure.videoSharingEnabled,
          endDate: courseStructure.end,
          hasChanges: courseStructure.hasChanges,
        }));
        dispatch(updateCourseActions(courseStructure.actions));
        // New sections are brought into view; a change of existing items (named in the event) keeps the place.
        if (scroll) { window.requestAnimationFrame(showNewest); }
        scroll = false;
      } catch {
        // The next change, or the person's own reload, brings it back.
      }
    };
    const onChange = (event: Event) => {
      const { detail } = event as CustomEvent;
      if (detail && typeof detail === 'object') { detail.refreshed = true; }
      scroll = scroll || !(detail?.locators?.length);
      if (timer !== undefined) { return; }
      timer = window.setTimeout(reload, Math.max(0, last + MIN_GAP_MS - Date.now()));
    };
    window.addEventListener(OUTLINE_CHANGED, onChange);
    return () => {
      active = false;
      window.removeEventListener(OUTLINE_CHANGED, onChange);
      if (timer !== undefined) { window.clearTimeout(timer); }
    };
  }, [courseId, dispatch]);
};
