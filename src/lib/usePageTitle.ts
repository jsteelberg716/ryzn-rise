import { useEffect } from 'react';

export const HOME_TITLE = 'RYZN: gym log for iPhone';

/** Browser tab title. `null` is the home page. */
export function usePageTitle(title: string | null) {
  useEffect(() => {
    document.title = title ? `${title} | RYZN` : HOME_TITLE;
  }, [title]);
}
