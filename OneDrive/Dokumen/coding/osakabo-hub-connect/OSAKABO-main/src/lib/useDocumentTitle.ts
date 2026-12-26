import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/site';

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${SITE_CONFIG.name}`
      : `${SITE_CONFIG.fullName} | ${SITE_CONFIG.organization} ${SITE_CONFIG.period}`;
  }, [title]);
}
