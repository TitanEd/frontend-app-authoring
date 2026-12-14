import { renderHook } from '@testing-library/react';

import { TEAM_CHANGED, useCourseTeamChangesFromCopilot } from './useCourseTeamChangesFromCopilot';

const mockInvalidate = jest.fn();
jest.mock('@tanstack/react-query', () => ({ useQueryClient: () => ({ invalidateQueries: mockInvalidate }) }));

describe('useCourseTeamChangesFromCopilot', () => {
  it('loads the course team again when the Copilot changed it', () => {
    const { unmount } = renderHook(() => useCourseTeamChangesFromCopilot('course-v1:A+B+C'));
    const detail = { refreshed: false };
    window.dispatchEvent(new CustomEvent(TEAM_CHANGED, { detail }));
    expect(detail.refreshed).toBe(true);
    expect(mockInvalidate).toHaveBeenCalledWith({ queryKey: ['courseTeam', 'course-v1:A+B+C'] });
    unmount();
    const later = { refreshed: false };
    window.dispatchEvent(new CustomEvent(TEAM_CHANGED, { detail: later }));
    expect(later.refreshed).toBe(false);
  });
});
