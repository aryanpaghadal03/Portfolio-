import type { ProfileStat } from '../types';

export const RESUME_DOWNLOAD_FILENAME = 'Aryan_Paghadal_Resume.pdf';
export const DEFAULT_LINKEDIN_URL = 'https://www.linkedin.com/in/aryan-paghadal-299b00337/';

/** Normalizes legacy misspelling from remote DB while respecting real spelling. */
export function formatProfileName(name?: string): string {
  if (!name) return 'Aryan Paghadal';
  return name.replace(/\bPaghdal\b/gi, 'Paghadal');
}

export function formatLinkedinUrl(url?: string): string {
  if (!url) return DEFAULT_LINKEDIN_URL;
  return url.replace(/aryan-paghdal-299b00337\/?/gi, 'aryan-paghadal-299b00337/');
}

export function filterProfileStats(stats?: ProfileStat[]): ProfileStat[] {
  if (!stats) return [];
  return stats.filter(
    (s) => !s.value?.includes('86.4') && !s.label?.toLowerCase().includes('bca score')
  );
}

export function cleanEducationDetail(detail?: string): string | undefined {
  if (!detail) return undefined;
  if (detail.includes('86.4') || detail.toLowerCase().includes('percentage')) {
    return undefined;
  }
  return detail;
}
