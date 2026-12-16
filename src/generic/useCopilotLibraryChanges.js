import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';

// Studio indexes library changes for search a moment after they are saved: the lists are asked again then.
const SEARCH_RETRIES_MS = [1500, 4500];

const isLibrarySearch = (libraryId) => (query) => {
  const filter = query.queryKey[5];
  return query.queryKey[0] === 'content_search'
    && (Array.isArray(filter) || typeof filter === 'string')
    && filter.includes(`context_key = "${libraryId}"`);
};

/**
 * TELS Copilot changes a content library with the library pages' own requests and then fires
 * `tels:library-changed` with the library's key. The open library (`libraryId`) and the libraries list load their
 * data again; `detail.refreshed` tells the Copilot it need not ask for a reload.
 */
const useCopilotLibraryChanges = (libraryId) => {
  const queryClient = useQueryClient();
  useEffect(() => {
    const timers = [];
    const onChange = (event) => {
      const changed = event.detail?.library_key || '';
      queryClient.invalidateQueries({ queryKey: ['contentLibrary', 'list'] });
      if (libraryId && changed !== libraryId) { return; }
      if (event.detail && typeof event.detail === 'object') { event.detail.refreshed = true; }
      if (!libraryId) { return; }
      const search = isLibrarySearch(libraryId);
      queryClient.invalidateQueries({ queryKey: ['contentLibrary', libraryId] });
      queryClient.invalidateQueries({ predicate: search });
      SEARCH_RETRIES_MS.forEach((ms) => {
        timers.push(setTimeout(() => queryClient.invalidateQueries({ predicate: search }), ms));
      });
    };
    window.addEventListener('tels:library-changed', onChange);
    return () => {
      window.removeEventListener('tels:library-changed', onChange);
      timers.forEach(clearTimeout);
    };
  }, [queryClient, libraryId]);
};

export default useCopilotLibraryChanges;
