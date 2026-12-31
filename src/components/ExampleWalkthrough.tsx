import { useEffect, useState, type ReactNode } from 'react';
import type { DerivedStatus } from '../engine/types';
import {
  adoptExample,
  completeExamplePrayer,
  EXAMPLE_STEP_COUNT,
  startBlankFromExample,
  useExamplePrayerDone,
} from '../store/example-session';
import { useOnboardingStore } from '../store/onboarding-store';
import { useUIStore } from '../store/ui-store';

const STATUS_KEY: { status: DerivedStatus; swatch: string; label: string; text: string }[] = [
  { status: 'complete', swatch: 'border-green-600', label: 'Green', text: 'you’ve done it' },
  { status: 'available', swatch: 'border-blue-500', label: 'Blue', text: 'you can do it now' },
  {
    status: 'blocked',
    swatch: 'border-stone-500',
    label: 'Grey',
    text: 'locked until you do what’s above it',
  },
];

const STATUS_CYCLE_MS = 2200;

export function ExampleChromeDim() {
  return <div aria-hidden="true" className="absolute inset-0 z-40 bg-black/75" />;
}

function PrimaryButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-md bg-[#2b1d0e] px-4 py-2 text-sm font-semibold text-[#fef3c7] hover:bg-[#4a3218]"
    >
      {children}
    </button>
  );
}

/** Lights up each status on the graph in turn. Pointing at a row holds it. */
function StatusKey() {
  const active = useOnboardingStore((s) => s.exampleStatus);
  const setActive = useOnboardingStore((s) => s.setExampleStatus);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      const current = useOnboardingStore.getState().exampleStatus;
      const index = STATUS_KEY.findIndex((row) => row.status === current);
      setActive(STATUS_KEY[(index + 1) % STATUS_KEY.length]!.status);
    }, STATUS_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [held, setActive]);

  return (
    <ul className="mt-2 text-sm" onMouseLeave={() => setHeld(false)}>
      {STATUS_KEY.map((row) => (
        <li
          key={row.status}
          onMouseEnter={() => {
            setHeld(true);
            setActive(row.status);
          }}
          className={`flex items-center gap-2.5 rounded px-2 py-1 transition-colors ${
            active === row.status ? 'bg-[#2b1d0e]/10' : ''
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-4 w-6 shrink-0 rounded border-[3px] bg-[#1e1b18] ${row.swatch}`}
          />
          <span>
            <strong>{row.label}:</strong> {row.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** First-run walkthrough. The only light surface on the page, so it stands out by contrast. */
export function ExampleWalkthrough() {
  const step = useOnboardingStore((s) => s.exampleStep);
  const setStep = useOnboardingStore((s) => s.setExampleStep);
  const prayerDone = useExamplePrayerDone();
  const next = () => setStep(step + 1);

  const addFirstGoal = () => {
    startBlankFromExample();
    useUIStore.getState().setShowAddNode(true, 'goal');
  };

  let title: string;
  let body: ReactNode;
  let actions: ReactNode;

  if (step === 1) {
    title = 'Plan your OSRS goals';
    body =
      'Pick something you want, and see everything you need to do first. Here’s a plan for the Fire Cape: start at the top and work down.';
    actions = <PrimaryButton onClick={next}>Show me how it works</PrimaryButton>;
  } else if (step === 2) {
    title = 'The outline shows what’s next';
    body = <StatusKey />;
    actions = <PrimaryButton onClick={next}>Next</PrimaryButton>;
  } else if (step === 3 && !prayerDone) {
    title = 'Say you’ve just hit 43 Prayer';
    body =
      'It’s the last thing you need before you can take on TzTok-Jad. Tick it off and watch him.';
    actions = <PrimaryButton onClick={completeExamplePrayer}>Tick off 43 Prayer</PrimaryButton>;
  } else if (step === 3) {
    title = 'TzTok-Jad is unlocked';
    body =
      'He’s turned blue, so you can fight him now. Dashed lines are things that help but aren’t required, so they don’t hold you back.';
    actions = <PrimaryButton onClick={next}>Next</PrimaryButton>;
  } else {
    title = 'What are you working towards?';
    body =
      'A quest, a boss, a skill level, an item: add it, then add what you need to get there. Your plan saves on this device.';
    actions = (
      <>
        <PrimaryButton onClick={addFirstGoal}>Add my first goal</PrimaryButton>
        <button
          type="button"
          onClick={adoptExample}
          className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-[#2b1d0e]/10"
        >
          Keep this example
        </button>
      </>
    );
  }

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="example-title"
      className="absolute bottom-6 left-1/2 z-30 flex min-h-[13rem] w-[min(28rem,calc(100%-2.5rem))] -translate-x-1/2 flex-col rounded-lg border border-[#8a6a3a] bg-[#ecdcb5] p-5 text-[#2b1d0e] shadow-2xl"
    >
      <div aria-live="polite">
        <p className="text-xs text-[#4f3a20]">
          {step} of {EXAMPLE_STEP_COUNT}
        </p>
        <h2 id="example-title" className="mt-0.5 text-xl font-bold">
          {title}
        </h2>
        {typeof body === 'string' ? (
          <p className="mt-1.5 text-sm leading-relaxed text-[#4f3a20]">{body}</p>
        ) : (
          body
        )}
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        {actions}
        <button
          type="button"
          onClick={startBlankFromExample}
          className="ml-auto rounded px-2 py-2 text-sm text-[#4f3a20] underline underline-offset-2 hover:text-[#2b1d0e]"
        >
          Skip
        </button>
      </div>
    </aside>
  );
}
