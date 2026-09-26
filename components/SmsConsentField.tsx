import React from 'react';
import { Link } from 'react-router-dom';
import { LEGAL_INFO, SMS_CONSENT_CHECKBOX_LABEL, SMS_CONSENT_DISCLOSURE } from '../constants';

interface SmsConsentFieldProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  idPrefix?: string;
}

/**
 * SMS opt-in checkbox + disclosure, shared by the real waitlist form
 * (pages/Contact.tsx) and the public opt-in proof page (pages/SmsOptIn.tsx)
 * so the Call-to-Action Twilio reviews is identical everywhere it appears.
 * Unchecked by default is enforced by the caller's initial state, not here.
 */
const SmsConsentField: React.FC<SmsConsentFieldProps> = ({ checked, onChange, idPrefix = 'sms-consent' }) => {
  const checkboxId = `${idPrefix}-checkbox`;
  const descriptionId = `${idPrefix}-description`;

  return (
    <div className="rounded-lg border border-brand-border bg-brand-background p-4">
      <div className="flex items-start gap-3">
        <input
          id={checkboxId}
          name="smsOptIn"
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-describedby={descriptionId}
          className="mt-1 h-5 w-5 rounded border-brand-border text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
        <label htmlFor={checkboxId} className="text-sm font-medium text-brand-foreground">
          {SMS_CONSENT_CHECKBOX_LABEL}
        </label>
      </div>
      <p id={descriptionId} className="mt-3 text-sm leading-relaxed text-brand-muted-text">
        {SMS_CONSENT_DISCLOSURE} See our{' '}
        <Link to={LEGAL_INFO.termsPath} className="text-brand-primary hover:text-brand-primary-hover font-medium">
          Terms
        </Link>
        ,{' '}
        <Link to={LEGAL_INFO.privacyPath} className="text-brand-primary hover:text-brand-primary-hover font-medium">
          Privacy Policy
        </Link>
        , and{' '}
        <Link to={LEGAL_INFO.smsPath} className="text-brand-primary hover:text-brand-primary-hover font-medium">
          SMS Terms
        </Link>
        .
      </p>
    </div>
  );
};

export default SmsConsentField;
