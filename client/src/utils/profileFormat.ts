import type { ProfileStat } from '../types';

export const RESUME_DOWNLOAD_FILENAME = 'Aryan_Paghadal_Resume.pdf';

/** Normalizes legacy misspelling from remote DB while respecting real spelling. */
export function formatProfileName(name?: string): string {
  if (!name) return 'Aryan Paghadal';
  return name.replace(/\bPaghdal\b/gi, 'Paghadal');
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
