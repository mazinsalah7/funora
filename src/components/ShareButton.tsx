import {Check, Copy, Share2, X as CloseIcon} from 'lucide-react';
import {useEffect, useState} from 'react';
import {SITE_CONFIG} from '../config/site';

interface ShareButtonProps {
  gameName: string;
  score: number | string;
  scoreUnit?: string;
  urlPath: string;
  customMessage?: string;
  label?: string;
  variant?: 'primary' | 'secondary';
}

export function ShareButton({
  gameName,
  score,
  scoreUnit = 'points',
  urlPath,
  customMessage,
  label = 'Share Result',
  variant = 'secondary',
}: ShareButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${urlPath}`
      : `${SITE_CONFIG.siteUrl}${urlPath}`;

  const message =
    customMessage ??
    `I just scored ${score} ${scoreUnit} in FUNORA ${gameName}! Can you beat my score?`;

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: `FUNORA – ${gameName}`,
        text: message,
        url: shareUrl,
      });
    } catch {
      // User cancelled native share; keep modal accessible
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${message} ${shareUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${message} ${shareUrl}`)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(message)}`;
  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(shareUrl)}`;

  const btnStyle =
    variant === 'primary'
      ? 'bg-[#7657F6] hover:bg-[#6444E8] text-white'
      : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1E1E2E] text-[#202033] dark:text-slate-100 hover:border-[#7657F6]/60';

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${btnStyle}`}
      >
        <Share2 className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-result-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#181826] border border-slate-200 dark:border-slate-700/80 shadow-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3
                id="share-result-title"
                className="text-lg font-bold text-[#202033] dark:text-white"
              >
                Share Your Result
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close share dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            {/* HTML & CSS Result Card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#7657F6] via-[#6646EB] to-[#20C9A6] p-5 text-white mb-5 shadow-md">
              <div className="flex items-center justify-between text-xs font-semibold opacity-90 mb-3">
                <span>FUNORA</span>
                <span>{SITE_CONFIG.tagline}</span>
              </div>
              <div className="text-sm font-medium opacity-90">{gameName}</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold font-mono-nums tracking-tight">
                  {score}
                </span>
                <span className="text-sm font-semibold opacity-90">{scoreUnit}</span>
              </div>
              <p className="mt-3 text-sm leading-snug opacity-95">{message}</p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {canNativeShare && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share via Device</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] hover:border-[#7657F6] px-3 py-2.5 text-sm font-medium text-[#202033] dark:text-slate-100 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#20C9A6]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#20C9A6] hover:bg-[#19B594] px-3 py-2.5 text-sm font-semibold text-[#11111B] transition-colors"
              >
                <span>WhatsApp</span>
              </a>

              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134] hover:border-[#7657F6] px-3 py-2.5 text-sm font-medium text-[#202033] dark:text-slate-100 transition-colors"
              >
                <span>Facebook</span>
              </a>

              <a
                href={xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134] hover:border-[#7657F6] px-3 py-2.5 text-sm font-medium text-[#202033] dark:text-slate-100 transition-colors"
              >
                <span>Share on X</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
