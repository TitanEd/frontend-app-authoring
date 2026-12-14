import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';

/**
 * TELS Copilot tags outline items with the tag drawer's own request and then fires `tels:outline-changed`. The tag
 * counts and the tag drawer are react-query data, so they are loaded again here (the outline and unit hooks reload
 * the rest of the page).
 */
const useCopilotTagChanges = () => {
  const queryClient = useQueryClient();
  useEffect(() => {
    const onChange = () => {
      // The tag drawer's queries and the outline cards' tag counts.
      queryClient.invalidateQueries({ queryKey: ['contentTags'] });
      queryClient.invalidateQueries({ queryKey: ['contentTagsCount'] });
    };
    window.addEventListener('tels:outline-changed', onChange);
    return () => window.removeEventListener('tels:outline-changed', onChange);
  }, [queryClient]);
};

export default useCopilotTagChanges;
