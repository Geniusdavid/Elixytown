import { useId, useRef, useState, type FormEvent } from 'react';
import { Check, Mail } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/elixyData';
import { ResilientImage } from './ResilientImage';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STORAGE_KEY = 'elixy_town_waitlist_email';

export function WaitlistSection() {
  const inputId = useId();
  const feedbackId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [email, setEmail] = useState('');
  const [reservedEmail, setReservedEmail] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error' | 'success'>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) ? 'success' : 'idle';
    } catch {
      return 'idle';
    }
  });
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const trimmed = email.trim();

    if (!EMAIL_PATTERN.test(trimmed)) {
      setErrorMessage(
        'Please enter a valid email address (for example, settler@elixytown.gg).'
      );
      setStatus('error');
      inputRef.current?.focus();
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/reserve-plot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: trimmed }),
      });

      let data: { ok?: boolean; email?: string; error?: string } | null = null;
      try {
        data = (await response.json()) as {
          ok?: boolean;
          email?: string;
          error?: string;
        };
      } catch {
        data = null;
      }

      if (!response.ok || !data?.ok) {
        setErrorMessage(
          data?.error ||
            'Unable to send confirmation email right now. Please try again.'
        );
        setStatus('error');
        return;
      }

      const confirmedEmail = data.email || trimmed;
      try {
        localStorage.setItem(STORAGE_KEY, confirmedEmail);
      } catch {
        // Ignore storage errors in restricted contexts
      }

      setReservedEmail(confirmedEmail);
      setStatus('success');
      setEmail('');
    } catch {
      setErrorMessage(
        'Network error while sending your confirmation email. Please try again.'
      );
      setStatus('error');
    }
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setReservedEmail('');
    setErrorMessage('');
    setStatus('idle');
    window.setTimeout(() => inputRef.current?.focus(), 0);
  };

  return (
    <section id="waitlist" className="py-16 lg:py-24 bg-fur-deep">
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin">
        <div className="bg-canopy text-on-primary rounded-xl p-6 sm:p-10 lg:p-12 border border-moss/60 shadow-[0_16px_42px_-12px_rgba(0,0,0,0.55)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <figure className="bg-canopy-dark/80 border border-moss/50 rounded-xl p-4 flex flex-col gap-3.5 shadow-sm">
              <div className="overflow-hidden rounded-lg bg-fur-ink pixel-grid-bg border border-moss/40 p-2.5">
                <ResilientImage
                  src={MEDIA_ASSETS.settlerCharacter}
                  alt="Elixy Town customizable 2D pixel-art settler holding a warm lantern"
                  fallbackLabel="Create Your Settler"
                  className="w-full h-auto block rounded-md"
                />
              </div>
              <figcaption className="flex flex-col gap-1.5 px-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-title text-title-md text-on-primary">
                    Create Your Settler
                  </span>
                  <span className="font-label text-label-sm text-lava-soft uppercase tracking-wider shrink-0">
                    Custom Sprite
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-primary-container text-pretty">
                  Customize skin tone, hairstyle, tunic, and accessories before stepping into
                  Greenfield—no two settlers look alike.
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5 text-left">
            <span className="font-label text-label-md text-lava-soft uppercase tracking-wider">
              Greenfield Prototype Waitlist
            </span>

            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
              Ready to move to Elixy Town?
            </h2>

            <p className="font-body text-body-md text-on-primary-container text-pretty max-w-prose">
              We are inviting early settlers in small waves to test multiplayer movement, farming,
              crafting, and town life in your browser.
            </p>

            {status === 'success' ? (
              <div
                role="status"
                className="w-full max-w-md bg-canopy-dark/80 border border-moss/60 rounded-lg p-5 flex flex-col items-start gap-3"
              >
                <div className="flex items-center gap-2 text-on-primary font-title text-title-md">
                  <Check className="w-5 h-5 text-lava shrink-0" aria-hidden="true" />
                  <span>Plot reserved for {reservedEmail}</span>
                </div>
                <p className="font-body text-body-sm text-on-primary-container">
                  Confirmation email sent to {reservedEmail}. No spam—only playable prototype invites.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-11 px-1 rounded-sm font-label text-label-md text-lava-soft underline underline-offset-4 hover:text-on-primary transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava"
                >
                  Use a different email
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full max-w-md flex flex-col gap-2 text-left pt-1"
              >
                <label
                  htmlFor={inputId}
                  className="font-label text-label-md text-on-primary-container"
                >
                  Email address
                </label>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="relative flex-1 flex items-center">
                    <Mail
                      className="w-[18px] h-[18px] text-on-surface-variant absolute left-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      ref={inputRef}
                      id={inputId}
                      type="email"
                      required
                      disabled={status === 'submitting'}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === 'error') {
                          setStatus('idle');
                          setErrorMessage('');
                        }
                      }}
                      placeholder="settler@elixytown.gg"
                      inputMode="email"
                      aria-invalid={status === 'error'}
                      aria-describedby={feedbackId}
                      className={`w-full min-h-11 pl-10 pr-3.5 py-2.5 rounded-md bg-fur-ink border text-on-surface placeholder:text-on-surface-variant/70 font-body text-body-md focus:outline-none focus:ring-2 disabled:opacity-60 ${
                        status === 'error'
                          ? 'border-lava focus:ring-lava'
                          : 'border-moss/60 focus:border-lava focus:ring-lava'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-lava-glow inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 rounded-md font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70 disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava"
                  >
                    {status === 'submitting' ? 'Sending...' : 'Reserve Plot'}
                  </button>
                </div>

                <p
                  id={feedbackId}
                  role={status === 'error' ? 'alert' : 'status'}
                  className={`font-body text-body-sm pt-0.5 ${
                    status === 'error'
                      ? 'text-[#FFB36B] font-medium'
                      : 'text-on-primary-container'
                  }`}
                >
                  {status === 'error'
                    ? errorMessage ||
                      'Please enter a valid email address (for example, settler@elixytown.gg).'
                    : 'No spam—only playable prototype invites.'}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
