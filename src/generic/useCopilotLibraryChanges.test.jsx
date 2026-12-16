import { renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import useCopilotLibraryChanges from './useCopilotLibraryChanges';

const setup = (libraryId) => {
  const queryClient = new QueryClient();
  const invalidate = jest.spyOn(queryClient, 'invalidateQueries').mockResolvedValue();
  const wrapper = ({ children }) => <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
  const hook = renderHook(() => useCopilotLibraryChanges(libraryId), { wrapper });
  return { invalidate, ...hook };
};

describe('useCopilotLibraryChanges', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  it('reloads the open library when the Copilot changed it, and says so', () => {
    const { invalidate, unmount } = setup('lib:TitanEd:LEAD');
    const detail = { library_key: 'lib:TitanEd:LEAD', refreshed: false };
    window.dispatchEvent(new CustomEvent('tels:library-changed', { detail }));
    expect(detail.refreshed).toBe(true);
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ['contentLibrary', 'lib:TitanEd:LEAD'] });
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ['contentLibrary', 'list'] });
    const searches = invalidate.mock.calls.filter(([arg]) => typeof arg.predicate === 'function').length;
    expect(searches).toBe(1);
    // The search index follows Studio a moment later: the lists are asked again.
    jest.advanceTimersByTime(5000);
    expect(invalidate.mock.calls.filter(([arg]) => typeof arg.predicate === 'function').length).toBe(3);
    unmount();
  });

  it('leaves other libraries alone', () => {
    const { invalidate, unmount } = setup('lib:TitanEd:LEAD');
    const detail = { library_key: 'lib:TitanEd:OTHER', refreshed: false };
    window.dispatchEvent(new CustomEvent('tels:library-changed', { detail }));
    expect(detail.refreshed).toBe(false);
    expect(invalidate).not.toHaveBeenCalledWith({ queryKey: ['contentLibrary', 'lib:TitanEd:LEAD'] });
    unmount();
  });

  it('reloads the libraries list on any library change', () => {
    const { invalidate, unmount } = setup(undefined);
    const detail = { library_key: 'lib:TitanEd:NEW', refreshed: false };
    window.dispatchEvent(new CustomEvent('tels:library-changed', { detail }));
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ['contentLibrary', 'list'] });
    expect(detail.refreshed).toBe(true);
    unmount();
  });
});
