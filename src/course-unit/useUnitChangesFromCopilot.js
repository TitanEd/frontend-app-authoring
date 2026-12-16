import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';

import { updateModel, updateModels } from '@src/generic/model-store';
import { getVerticalData } from './data/api';
import { fetchCourseSectionVerticalDataSuccess } from './data/slice';
import { fetchCourseVerticalChildrenData } from './data/thunk';

/**
 * TELS Copilot changes a unit (its name, visibility, publishing, discussion) through Studio's own requests and says
 * so with the window event `tels:outline-changed`, naming the changed items. When this unit is one of them, the unit
 * page loads its header, sidebar and component list again quietly (no loading screen, no toast), then asks the
 * components frame to draw itself again (`refreshFrame`, Studio's own "refreshXBlock" message), so components the
 * Copilot added show at once. Setting `detail.refreshed` tells the Copilot it need not ask for a page reload.
 */
export const OUTLINE_CHANGED = 'tels:outline-changed';

export const useUnitChangesFromCopilot = (blockId, sequenceId, refreshFrame = undefined) => {
  const dispatch = useDispatch();
  const redraw = useRef(refreshFrame);
  redraw.current = refreshFrame;
  useEffect(() => {
    let active = true;
    const reload = async () => {
      try {
        const data = await getVerticalData(blockId);
        if (!active) { return; }
        dispatch(fetchCourseSectionVerticalDataSuccess(data));
        dispatch(updateModel({ modelType: 'sequences', model: data.sequence || [] }));
        dispatch(updateModels({ modelType: 'units', models: data.units || [] }));
        dispatch(fetchCourseVerticalChildrenData(blockId, false, true));
        redraw.current?.();
      } catch {
        // The person's own reload brings it back.
      }
    };
    const onChange = (event) => {
      const locators = event.detail?.locators || [];
      if (locators.length && !locators.includes(blockId) && !locators.includes(sequenceId)) { return; }
      if (event.detail && typeof event.detail === 'object') { event.detail.refreshed = true; }
      reload();
    };
    window.addEventListener(OUTLINE_CHANGED, onChange);
    return () => {
      active = false;
      window.removeEventListener(OUTLINE_CHANGED, onChange);
    };
  }, [blockId, sequenceId, dispatch]);
};
