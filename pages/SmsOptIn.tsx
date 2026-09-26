import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SmsConsentField from '../components/SmsConsentField';
import { LEGAL_INFO } from '../constants';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

/**
 * Public, no-login SMS opt-in demonstration page. It exists so Twilio (and
 * anyone else) can review Aptura's SMS Call-to-Action directly, without
 * needing an account or invitation. It mirrors the checkbox and disclosure
 * used on the real waitlist form (pages/Contact.tsx) via SmsConsentField, so
 * the wording reviewers see here matches production exactly.
 *
 * "Continue" does not submit anywhere or create any record — it only reveals
 * a local confirmation of the choice that was made, so this page can be
 * used for review/screenshots without generating fake leads or fake
 * consent records in production systems.
 */
const SmsOptIn: React.FC = () => {
  useDocumentMeta(
    'SMS Notifications | Aptura',
    'How Aptura users opt in to transactional SMS messages, and the disclosure shown alongside the opt-in checkbox.',
    LEGAL_INFO.smsOptInPath
  );

  const [smsOptIn, setSmsOptIn] = useState(false);
  const [submittedChoice, setSubmittedChoice] = useState<boolean | null>(null);

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedChoice(smsOptIn);
  };

  return (
    <div className="py-16 sm:py-20 bg-brand-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <Link to="/" className="text-sm font-medium text-brand-primary hover:text-brand-primary-hover">
          &larr; Back to Aptura
        </Link>

        <h1 className="mt-6 text-3xl sm:text-4xl font-bold text-brand-foreground tracking-tight">
          SMS Notifications
        </h1>
        <p className="mt-4 text-lg text-brand-muted-text">
          Aptura can send you transactional text messages related to your account and property
          management activity.
        </p>

        <form onSubmit={handleContinue} className="mt-8 bg-brand-secondary-bg border border-brand-border rounded-lg p-6 space-y-6">
          <SmsConsentField checked={smsOptIn} onChange={setSmsOptIn} idPrefix="proof-sms-consent" />

          <div>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex justify-center py-3 px-8 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-brand-primary hover:bg-brand-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-secondary-bg focus:ring-brand-primary transition-colors duration-300"
            >
              Continue
            </button>
            <p className="mt-2 text-xs text-brand-muted-text">
              Consent is optional and is not a condition of using Aptura. Continue works whether or not
              the checkbox above is checked.
            </p>
          </div>

          {submittedChoice !== null && (
            <div
              role="status"
              className="rounded-md border border-brand-border bg-brand-background p-4 text-sm text-brand-foreground"
            >
              {submittedChoice
                ? 'Recorded: you opted in to transactional SMS messages.'
                : 'Recorded: you did not opt in to SMS messages. You can still use Aptura normally.'}
              <span className="block mt-1 text-brand-muted-text">
                This demonstration page does not send data anywhere or create an account.
              </span>
            </div>
          )}
        </form>

        <p className="mt-8 text-sm text-brand-muted-text">
          This page is a public, always-available reference for how the SMS opt-in Call-to-Action
          appears on Aptura's real sign-up form at{' '}
          <Link to="/contact" className="text-brand-primary hover:text-brand-primary-hover font-medium">
            /contact
          </Link>
          . For the full program description, see the{' '}
          <Link to={LEGAL_INFO.smsPath} className="text-brand-primary hover:text-brand-primary-hover font-medium">
            SMS Terms
          </Link>{' '}
          page.
        </p>
      </div>
    </div>
  );
};

export default SmsOptIn;
