import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { camelCase } from 'lodash';

import { getCourseDetails } from './data/api';
import { fetchCourseDetailsSuccess } from './data/slice';

/**
 * TELS Copilot saves Schedule & details through Studio's own API and then says which fields it changed with
 * this window event. The page loads the saved values quietly (no loading screen), puts the changed fields into
 * its form without touching the person's own unsaved edits elsewhere, re-opens the text editors when their text
 * changed, and briefly highlights the cards that changed. Setting `detail.refreshed` tells the Copilot that no
 * page reload is needed.
 */
export const DETAILS_CHANGED = 'tels:course-details-changed';

// Fields shown in a text editor that reads its text only when it opens.
const EDITOR_FIELDS = new Set(['overview', 'aboutSidebarHtml']);
// Card of each field (the page's section ids).
const CARD_OF = {
  startDate: 'details-schedule',
  endDate: 'details-schedule',
  enrollmentStart: 'details-schedule',
  enrollmentEnd: 'details-schedule',
  certificateAvailableDate: 'details-schedule',
  selfPaced: 'details-pacing',
  language: 'details-language',
  learningInfo: 'details-outcomes',
  effort: 'details-requirements',
};
const HIGHLIGHT_MS = 2400;

const highlight = (fields) => {
  const ids = [...new Set(fields.map((field) => CARD_OF[field] || 'details-introducing'))];
  const cards = ids.map((id) => document.getElementById(id)).filter(Boolean);
  cards.forEach((card) => {
    card.classList.remove('is-copilot-changed');
    // Restart the animation when the same card changes twice in a row.
    card.getBoundingClientRect();
    card.classList.add('is-copilot-changed');
    window.setTimeout(() => card.classList.remove('is-copilot-changed'), HIGHLIGHT_MS);
  });
  cards[0]?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
};

/**
 * Returns a number that grows each time the Copilot changed a text editor's field: use it in the key of the
 * card that holds the editors, so they open again with the new text.
 */
export const useDetailsChangesFromCopilot = ({ courseId, setField, forgetBaseline }) => {
  const dispatch = useDispatch();
  const [editorsVersion, setEditorsVersion] = useState(0);
  const callbacks = useRef({ setField, forgetBaseline });
  callbacks.current = { setField, forgetBaseline };

  useEffect(() => {
    let active = true;
    const onChange = async (event) => {
      const { detail } = event;
      if (detail && typeof detail === 'object') { detail.refreshed = true; }
      const fields = (Array.isArray(detail?.fields) ? detail.fields : []).map((field) => camelCase(String(field)));
      try {
        const details = await getCourseDetails(courseId);
        if (!active) { return; }
        dispatch(fetchCourseDetailsSuccess(details));
        fields.forEach((field) => {
          if (!Object.prototype.hasOwnProperty.call(details, field)) { return; }
          if (EDITOR_FIELDS.has(field)) { callbacks.current.forgetBaseline(field); }
          callbacks.current.setField(details[field], field);
        });
        if (fields.some((field) => EDITOR_FIELDS.has(field))) { setEditorsVersion((version) => version + 1); }
        window.requestAnimationFrame(() => highlight(fields));
      } catch {
        // The person's own reload brings the values; nothing on the page is lost.
      }
    };
    window.addEventListener(DETAILS_CHANGED, onChange);
    return () => {
      active = false;
      window.removeEventListener(DETAILS_CHANGED, onChange);
    };
  }, [courseId, dispatch]);

  return editorsVersion;
};
