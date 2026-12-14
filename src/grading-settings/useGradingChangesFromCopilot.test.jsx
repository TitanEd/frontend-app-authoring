import { renderHook } from '@testing-library/react';

import { GRADING_CHANGED, useGradingChangesFromCopilot } from './useGradingChangesFromCopilot';

const mockInvalidate = jest.fn();
jest.mock('@tanstack/react-query', () => ({ useQueryClient: () => ({ invalidateQueries: mockInvalidate }) }));

describe('useGradingChangesFromCopilot', () => {
  it('loads the grading policy again when the Copilot saved it', () => {
    const resetDataRef = { current: false };
    const { unmount } = renderHook(() => useGradingChangesFromCopilot('course-v1:A+B+C', resetDataRef));
    const detail = { refreshed: false };
    window.dispatchEvent(new CustomEvent(GRADING_CHANGED, { detail }));
    expect(detail.refreshed).toBe(true);
    // The grade bar keeps its own copy of the ranges and takes the loaded ones only when this is set.
    expect(resetDataRef.current).toBe(true);
    expect(mockInvalidate).toHaveBeenCalledWith({ queryKey: ['gradingSettings', 'course-v1:A+B+C'] });
    unmount();
    const later = { refreshed: false };
    window.dispatchEvent(new CustomEvent(GRADING_CHANGED, { detail: later }));
    expect(later.refreshed).toBe(false);
  });
});
