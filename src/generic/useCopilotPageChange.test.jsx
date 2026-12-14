import { renderHook } from '@testing-library/react';

import useCopilotPageChange from './useCopilotPageChange';

describe('useCopilotPageChange', () => {
  it('reloads the page on any of its events and says so, until unmounted', () => {
    const reload = jest.fn();
    const { unmount } = renderHook(() => useCopilotPageChange(['tels:a-changed', 'tels:b-changed'], reload));
    const detail = { refreshed: false };
    window.dispatchEvent(new CustomEvent('tels:b-changed', { detail }));
    expect(detail.refreshed).toBe(true);
    expect(reload).toHaveBeenCalledTimes(1);
    window.dispatchEvent(new CustomEvent('tels:other', { detail: {} }));
    expect(reload).toHaveBeenCalledTimes(1);
    unmount();
    const later = { refreshed: false };
    window.dispatchEvent(new CustomEvent('tels:a-changed', { detail: later }));
    expect(later.refreshed).toBe(false);
  });
});
