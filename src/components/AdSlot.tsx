import {ADS_CONFIG, AdPlacementId} from '../config/ads';

interface AdSlotProps {
  placement: AdPlacementId;
  className?: string;
}

export function AdSlot({placement, className = ''}: AdSlotProps) {
  if (!ADS_CONFIG.enabled) return null;
  const slot = ADS_CONFIG.placements[placement];
  if (!slot || !slot.enabled) return null;

  // Placeholder mode for safe development & future AdSense/Adsterra swap
  if (!ADS_CONFIG.showDevPlaceholders) return null;

  return (
    <aside
      aria-label={`Advertisement: ${slot.label}`}
      data-ad-placement={placement}
      className={`w-full my-6 select-none ${className}`}
    >
      <div className="mx-auto max-w-5xl rounded-2xl border border-dashed border-slate-300 dark:border-slate-700/80 bg-slate-100/70 dark:bg-[#171724] px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left min-h-[76px] sm:min-h-[90px]">
        <div className="flex flex-col">
          <span className="text-[11px] font-medium tracking-wider uppercase text-slate-600 dark:text-slate-300">
            Advertisement
          </span>
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
            {slot.label}
          </span>
        </div>
        <span className="text-xs font-mono-nums text-slate-600 dark:text-slate-300">
          Desktop {slot.desktopSize} · Mobile {slot.mobileSize}
        </span>
      </div>
    </aside>
  );
}
