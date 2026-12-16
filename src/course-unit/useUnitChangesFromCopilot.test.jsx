import { act, renderHook } from '@testing-library/react';

import { getVerticalData } from './data/api';
import { OUTLINE_CHANGED, useUnitChangesFromCopilot } from './useUnitChangesFromCopilot';

const mockDispatch = jest.fn();
jest.mock('react-redux', () => ({ useDispatch: () => mockDispatch }));
jest.mock('./data/api', () => ({ getVerticalData: jest.fn() }));
jest.mock('./data/thunk', () => ({
  fetchCourseVerticalChildrenData: (...args) => ({ type: 'children', args }),
}));

const announce = (locators) => {
  const detail = { refreshed: false, locators };
  window.dispatchEvent(new CustomEvent(OUTLINE_CHANGED, { detail }));
  return detail;
};

describe('useUnitChangesFromCopilot', () => {
  beforeEach(() => {
    getVerticalData.mockResolvedValue({ sequence: [], units: [] });
    mockDispatch.mockClear();
    getVerticalData.mockClear();
  });

  it('reloads this unit quietly when the Copilot changed it', async () => {
    const { unmount } = renderHook(() => useUnitChangesFromCopilot('unit-1', 'seq-1'));
    let detail;
    await act(async () => { detail = announce(['unit-1']); });
    expect(detail.refreshed).toBe(true);
    expect(getVerticalData).toHaveBeenCalledWith('unit-1');
    const types = mockDispatch.mock.calls.map(([action]) => action.type);
    expect(types).toContain('courseUnit/fetchCourseSectionVerticalDataSuccess');
    expect(mockDispatch.mock.calls.at(-1)[0]).toEqual({ type: 'children', args: ['unit-1', false, true] });
    unmount();
    expect(announce(['unit-1']).refreshed).toBe(false);
  });

  it('redraws the components frame after the data, so new components show', async () => {
    const refreshFrame = jest.fn();
    renderHook(() => useUnitChangesFromCopilot('unit-1', 'seq-1', refreshFrame));
    await act(async () => { announce(['unit-1']); });
    expect(refreshFrame).toHaveBeenCalledTimes(1);
    await act(async () => { announce(['unit-9']); });
    expect(refreshFrame).toHaveBeenCalledTimes(1);
  });

  it('ignores changes of other items and survives a failed reload', async () => {
    renderHook(() => useUnitChangesFromCopilot('unit-1', 'seq-1'));
    await act(async () => { expect(announce(['unit-9']).refreshed).toBe(false); });
    expect(getVerticalData).not.toHaveBeenCalled();
    getVerticalData.mockRejectedValue(new Error('down'));
    await act(async () => { expect(announce([]).refreshed).toBe(true); });
    expect(mockDispatch).not.toHaveBeenCalled();
  });
});
