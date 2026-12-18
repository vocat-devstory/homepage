import { trackAttrs as coreTrackAttrs } from '@core/analytics/analytics';

/** 404 페이지에서 GA로 보내는 누른 것(click_target). 언어 링크의 세부 값(click_label)은 Locale입니다. */
export enum TrackTarget {
  Language = 'not_found_language',
}

export const trackAttrs = (target: TrackTarget, label?: string): Record<string, string> => coreTrackAttrs(target, label);
