import { act, renderHook } from '@testing-library/react';

import { getCourseOutlineIndex } from './data/api';
import { OUTLINE_CHANGED, useOutlineChangesFromCopilot } from './useOutlineChangesFromCopilot';

const mockDispatch = jest.fn();
jest.mock('react-redux', () => ({ useDispatch: () => mockDispatch }));
jest.mock('./data/api', () => ({ getCourseOutlineIndex: jest.fn() }));

const OUTLINE = {
  courseReleaseDate: 'soon',
  courseStructure: {
    highlightsEnabledForMessaging: false,
    videoSharingOptions: 'x',
    videoSharingEnabled: false,
    end: null,
    hasChanges: true,
    actions: { deletable: false },
  },
};

const announce = () => {
  const detail = { refreshed: false };
  window.dispatchEvent(new CustomEvent(OUTLINE_CHANGED, { detail }));
  return detail;
};

describe('useOutlineChangesFromCopilot', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    (getCourseOutlineIndex as jest.Mock).mockResolvedValue(OUTLINE);
    mockDispatch.mockClear();
  });
  afterEach(() => jest.useRealTimers());

  it('reloads the outline quietly when the Copilot changes it, at most once per burst', async () => {
    const { unmount } = renderHook(() => useOutlineChangesFromCopilot('course-v1:A+B+C'));
    expect(announce().refreshed).toBe(true);
    announce();
    await act(async () => {
      jest.advanceTimersByTime(10);
    });
    expect(getCourseOutlineIndex).toHaveBeenCalledTimes(1);
    expect(getCourseOutlineIndex).toHaveBeenCalledWith('course-v1:A+B+C');
    const types = mockDispatch.mock.calls.map(([action]) => action.type);
    expect(types).toEqual([
      'courseOutline/fetchOutlineIndexSuccess',
      'courseOutline/updateStatusBar',
      'courseOutline/updateCourseActions',
    ]);
    // No loading state: the page keeps showing the outline while it reloads.
    expect(types.some((type) => type.includes('LoadingStatus'))).toBe(false);
    unmount();
    expect(announce().refreshed).toBe(false);
  });

  it('keeps the outline as it is when the reload fails', async () => {
    (getCourseOutlineIndex as jest.Mock).mockRejectedValue(new Error('down'));
    renderHook(() => useOutlineChangesFromCopilot('course-v1:A+B+C'));
    announce();
    await act(async () => {
      jest.advanceTimersByTime(10);
    });
    expect(mockDispatch).not.toHaveBeenCalled();
  });
});
