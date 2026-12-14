import { renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import useCopilotTagChanges from './useCopilotTagChanges';

describe('useCopilotTagChanges', () => {
  it('loads the tag queries again when the Copilot changed the outline', () => {
    const queryClient = new QueryClient();
    const invalidate = jest.spyOn(queryClient, 'invalidateQueries').mockResolvedValue();
    const wrapper = ({ children }) => <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
    const { unmount } = renderHook(() => useCopilotTagChanges(), { wrapper });
    window.dispatchEvent(new CustomEvent('tels:outline-changed', { detail: { locators: ['x'] } }));
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ['contentTags'] });
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ['contentTagsCount'] });
    unmount();
    window.dispatchEvent(new CustomEvent('tels:outline-changed'));
    expect(invalidate).toHaveBeenCalledTimes(2);
  });
});
