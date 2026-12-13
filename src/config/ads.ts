export type AdPlacementId =
  | 'home-banner'
  | 'home-middle'
  | 'game-top'
  | 'game-bottom'
  | 'footer-banner';

export interface AdSlotConfig {
  enabled: boolean;
  label: string;
  desktopSize: string;
  mobileSize: string;
}

/**
 * Central Advertisement Configuration
 * Toggle `enabled` globally or per placement when integrating an ad network
 * (e.g., Google AdSense, Adsterra) in the future.
 */
export const ADS_CONFIG: {
  enabled: boolean;
  showDevPlaceholders: boolean;
  placements: Record<AdPlacementId, AdSlotConfig>;
} = {
  enabled: true,
  showDevPlaceholders: true,
  placements: {
    'home-banner': {
      enabled: true,
      label: 'Homepage Banner Slot',
      desktopSize: '728 × 90',
      mobileSize: '320 × 50',
    },
    'home-middle': {
      enabled: true,
      label: 'Homepage Mid-Feed Slot',
      desktopSize: '970 × 90',
      mobileSize: '320 × 100',
    },
    'game-top': {
      enabled: true,
      label: 'Game Header Banner Slot',
      desktopSize: '728 × 90',
      mobileSize: '320 × 50',
    },
    'game-bottom': {
      enabled: true,
      label: 'Game Footer Banner Slot',
      desktopSize: '728 × 90',
      mobileSize: '300 × 250',
    },
    'footer-banner': {
      enabled: true,
      label: 'Footer Banner Slot',
      desktopSize: '728 × 90',
      mobileSize: '320 × 50',
    },
  },
};
