import React from 'react';
import { Link } from 'react-router-dom';
import LegalPageLayout, { LegalSection } from '../../components/legal/LegalPageLayout';
import { LEGAL_INFO } from '../../constants';

const SmsTerms: React.FC = () => {
  return (
    <LegalPageLayout
      title="SMS Terms and Opt-In Disclosure"
      description="How the Aptura Property Management Messaging SMS program works, how to opt in and opt out, and related carrier disclosures."
      path={LEGAL_INFO.smsPath}
    >
      <LegalSection id="program" title="Program Description">
        <p>
          Program name: <span className="font-medium text-brand-foreground">{LEGAL_INFO.smsProgramName}</span>
        </p>
        <p>
          This program sends transactional and operational text messages related to your property
          management account, including:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Maintenance updates and scheduling</li>
          <li>Rent and payment reminders</li>
          <li>Approvals and account notices</li>
          <li>Support communications</li>
          <li>Verification codes</li>
        </ul>
        <p>This program does not send marketing or promotional messages.</p>
      </LegalSection>

      <LegalSection id="opt-in" title="How You Opt In">
        <p>
          You opt in to receive text messages through a separate, affirmative action, such as checking
          an SMS consent checkbox during account setup or in your account settings. The SMS consent
          checkbox is unchecked by default and is never pre-selected on your behalf.
        </p>
        <p>
          Consent to receive text messages is voluntary and is not a condition of purchasing any product
          or service, entering a lease, creating an account, or otherwise using Aptura's Services.
        </p>
      </LegalSection>

      <LegalSection id="frequency-fees" title="Message Frequency and Fees">
        <p>Message frequency varies based on your property management activity. Message and data rates may apply.</p>
      </LegalSection>

      <LegalSection id="opt-out-help" title="Opt Out and Help">
        <ul className="list-disc pl-6 space-y-2">
          <li>Reply <span className="font-medium text-brand-foreground">STOP</span>, <span className="font-medium text-brand-foreground">END</span>, <span className="font-medium text-brand-foreground">CANCEL</span>, <span className="font-medium text-brand-foreground">UNSUBSCRIBE</span>, or <span className="font-medium text-brand-foreground">QUIT</span> to any message to opt out at any time.</li>
          <li>Reply <span className="font-medium text-brand-foreground">HELP</span> for help.</li>
          <li>Reply <span className="font-medium text-brand-foreground">START</span> to re-enable messages, where supported by your carrier.</li>
        </ul>
      </LegalSection>

      <LegalSection id="carrier-disclaimers" title="Carrier Disclaimers">
        <ul className="list-disc pl-6 space-y-2">
          <li>Carriers are not liable for delayed or undelivered messages.</li>
          <li>Message delivery is not guaranteed.</li>
        </ul>
      </LegalSection>

      <LegalSection id="mobile-information" title="Mobile Information and Privacy" highlight>
        <p>
          No mobile information or SMS consent is shared with third parties for their marketing or
          promotional purposes. For more detail on how we handle mobile information, see our{' '}
          <Link to={LEGAL_INFO.privacyPath} className="text-brand-primary hover:text-brand-primary-hover font-medium">Privacy Policy</Link>.
        </p>
      </LegalSection>

      <LegalSection id="example-disclosure" title="Example Opt-In Disclosure">
        <p>
          The text below is an <span className="font-medium text-brand-foreground">implementation example</span> of
          the opt-in disclosure shown next to the SMS consent checkbox in Aptura's product. It is provided
          for illustration only and is not a live or submittable form on this page.
        </p>
        <blockquote className="border-l-4 border-brand-primary bg-brand-secondary-bg rounded-r-lg p-4 italic text-brand-foreground">
          "I agree to receive recurring transactional and operational text messages from Aptura regarding
          my property-management account, including maintenance updates, scheduling, payment reminders,
          account notifications, and security messages. Message frequency varies. Message and data rates
          may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase or
          service. See Aptura's SMS Terms and Privacy Policy."
        </blockquote>
        <div className="flex items-start gap-2 pt-1" aria-hidden="true">
          <input type="checkbox" disabled checked={false} className="mt-1 h-4 w-4 rounded border-brand-border" />
          <span className="text-sm">Example checkbox shown unchecked by default, as required for opt-in consent.</span>
        </div>
      </LegalSection>

      <LegalSection id="contact" title="Contact Us">
        <p>Questions about this SMS program can be sent to:</p>
        <p>
          {LEGAL_INFO.companyName}<br />
          Email: <a href={`mailto:${LEGAL_INFO.supportEmail}`} className="text-brand-primary hover:text-brand-primary-hover font-medium">{LEGAL_INFO.supportEmail}</a><br />
          Mailing Address: {LEGAL_INFO.mailingAddress}
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
};

export default SmsTerms;
