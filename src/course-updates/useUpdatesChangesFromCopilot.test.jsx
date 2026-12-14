import { renderHook } from '@testing-library/react';

import { UPDATES_CHANGED, useUpdatesChangesFromCopilot } from './useUpdatesChangesFromCopilot';

const mockDispatch = jest.fn();
jest.mock('react-redux', () => ({ useDispatch: () => mockDispatch }));
jest.mock('./data/thunk', () => ({
  fetchCourseUpdatesQuery: (id) => ({ type: 'updates', id }),
  fetchCourseHandoutsQuery: (id) => ({ type: 'handouts', id }),
}));

describe('useUpdatesChangesFromCopilot', () => {
  it('loads the updates and handouts again when the Copilot changed them', () => {
    const { unmount } = renderHook(() => useUpdatesChangesFromCopilot('course-v1:A+B+C'));
    const detail = { refreshed: false };
    window.dispatchEvent(new CustomEvent(UPDATES_CHANGED, { detail }));
    expect(detail.refreshed).toBe(true);
    expect(mockDispatch.mock.calls).toEqual([
      [{ type: 'updates', id: 'course-v1:A+B+C' }],
      [{ type: 'handouts', id: 'course-v1:A+B+C' }],
    ]);
    unmount();
    const later = { refreshed: false };
    window.dispatchEvent(new CustomEvent(UPDATES_CHANGED, { detail: later }));
    expect(later.refreshed).toBe(false);
  });
});
