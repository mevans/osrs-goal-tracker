import { Link } from 'react-router-dom';
import { useConsentStore } from '../store/consent-store';

const buttonClass =
  'px-4 py-1.5 text-sm font-medium text-white bg-surface-600 hover:bg-surface-700 border border-stone-600 rounded';

export function ConsentBanner() {
  const ads = useConsentStore((s) => s.ads);
  const settingsOpen = useConsentStore((s) => s.settingsOpen);
  const setAds = useConsentStore((s) => s.setAds);

  if (ads !== undefined && !settingsOpen) return null;

  return (
    <section
      aria-label="Cookie choices"
      className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 rounded-lg border border-surface-border bg-surface-800 p-4 text-white shadow-xl"
    >
      <h2 className="text-sm font-semibold text-brand-text">Advertising cookies</h2>
      <p className="mt-1 text-sm text-stone-300">
        We&apos;d like to use Google Ads cookies to see whether our ads bring people to Planscape.
        This shares usage data with Google. Everything works the same if you decline, and you can
        change your mind under ⋯ → Cookie settings.{' '}
        <Link to="/privacy" className="underline hover:text-white">
          Privacy policy
        </Link>
      </p>
      {ads && (
        <p className="mt-2 text-xs text-stone-400">
          Current choice: {ads === 'granted' ? 'accepted' : 'declined'}
        </p>
      )}
      <div className="mt-3 flex justify-end gap-2">
        <button onClick={() => setAds('denied')} className={buttonClass}>
          Decline
        </button>
        <button onClick={() => setAds('granted')} className={buttonClass}>
          Accept
        </button>
      </div>
    </section>
  );
}
