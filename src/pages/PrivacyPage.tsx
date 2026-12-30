import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../../site.config';
import { GOOGLE_ADS } from '../analytics/config';
import { useConsentStore } from '../store/consent-store';

const linkClass = 'text-brand-bright underline hover:text-brand';

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8 space-y-3">
      <h2 className="text-lg font-semibold text-brand-text">{title}</h2>
      {children}
    </section>
  );
}

export function PrivacyPage() {
  return (
    <main className="h-screen overflow-y-auto bg-surface-900 text-stone-300">
      <div className="mx-auto max-w-2xl px-5 pt-8 pb-72 text-sm leading-relaxed">
        <Link to="/" className={linkClass}>
          ← Back to Planscape
        </Link>
        <h1 className="mt-6 text-2xl font-bold text-white">Privacy policy</h1>
        <p className="mt-1 text-stone-500">Last updated 30 December 2026</p>
        <p className="mt-4">
          Planscape has no accounts. Your plan stays in your browser unless you sync or share it.
          Advertising cookies are only used if you accept them.
        </p>

        <Section title="Who runs Planscape">
          <p>
            Planscape is run by {SITE.privacyContact.name}, who is responsible for the personal data
            described here. You can get in touch at{' '}
            <a href={SITE.privacyContact.url} className={linkClass}>
              {SITE.privacyContact.label}
            </a>
            .
          </p>
        </Section>

        <Section title="Stored in your browser">
          <p>
            Your plan, notes, preferences, linked player details, sync code and cookie choice are
            saved in your browser&apos;s local storage so the app works between visits. They stay
            there until you clear this site&apos;s data.
          </p>
        </Section>

        <Section title="Device sync">
          <p>
            If you turn on device sync, your plan and notes are stored on Cloudflare under a random
            code. Anyone with the code can read or overwrite them, so keep it private and avoid
            putting personal information in your notes.
          </p>
          <p>
            Synced copies do not currently expire, and unlinking a device does not delete them. To
            clear the stored content, delete everything in your plan and notes while still linked
            and let it sync. You can also ask us to delete the copy.
          </p>
        </Section>

        <Section title="Share links">
          <p>
            A share link contains your full plan and notes. Anyone you give it to can read them, and
            a link cannot be withdrawn once shared.
          </p>
        </Section>

        <Section title="Linked players">
          <p>
            If you link a player, your browser sends the RuneScape name to{' '}
            <ExternalLink href="https://wiseoldman.net">Wise Old Man</ExternalLink> to fetch public
            skill levels and boss kill counts, and again each time you open the planner. Use{' '}
            <em>Reset synced data</em> in the Link player window to stop this.
          </p>
        </Section>

        <Section title="Analytics">
          <p>
            We use <ExternalLink href="https://plausible.io/data-policy">Plausible</ExternalLink> to
            count visits and the features people use, such as adding a node. It does not use cookies
            or track you across sites. It reports things like the page, referring site, country,
            browser and device type. We do not send it your plan&apos;s contents or player name.
          </p>
        </Section>

        {GOOGLE_ADS.enabled && (
          <Section title="Advertising cookies">
            <p>
              If you accept, we load Google&apos;s advertising tag to see whether our ads lead
              people to use Planscape. Google receives your IP address, browser details, the page
              address, any ad click identifier, and a signal when you add a node. It sets cookies
              whose names start with <code>_gcl</code>, which last up to 90 days. We have ad
              personalisation turned off.
            </p>
            <p>
              If you decline, the tag is not loaded.{' '}
              <ExternalLink href="https://business.safety.google/privacy/">
                How Google uses this data
              </ExternalLink>
              .
            </p>
            <button
              onClick={() => useConsentStore.getState().openSettings()}
              className="rounded border border-stone-600 bg-surface-700 px-3 py-1.5 text-white hover:bg-surface-600"
            >
              Change cookie settings
            </button>
          </Section>
        )}

        <Section title="Hosting and images">
          <p>
            The site is hosted on GitHub Pages and delivered through Cloudflare. Some icons load
            from the OSRS Wiki and jsDelivr. As with any website, these services receive your IP
            address and browser details when your browser contacts them.
          </p>
        </Section>

        <Section title="Why we can use this data">
          <p>
            Advertising cookies rely on your consent, which you can withdraw at any time. Device
            sync and player lookups are used to provide the features you ask for. Hosting, security
            and cookieless analytics rely on our legitimate interest in running and improving
            Planscape. We do not sell your data.
          </p>
          <p>
            Some of these providers process data outside the UK and EU. Their own policies explain
            the safeguards they use and how long they keep data.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            Depending on where you live, you can ask to see, correct, delete or receive a copy of
            your personal data, or object to or restrict its use. With no accounts, we may need your
            sync code to find a synced plan. Do not post the code publicly.
          </p>
          <p>
            You can also complain to your data protection authority. In the UK, that is the{' '}
            <ExternalLink href="https://ico.org.uk/make-a-complaint/">ICO</ExternalLink>.
          </p>
        </Section>
      </div>
    </main>
  );
}
