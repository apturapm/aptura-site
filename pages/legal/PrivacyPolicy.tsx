import React from 'react';
import { Link } from 'react-router-dom';
import LegalPageLayout, { LegalSection } from '../../components/legal/LegalPageLayout';
import { LEGAL_INFO } from '../../constants';

const PrivacyPolicy: React.FC = () => {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      description="How Aptura collects, uses, and protects information from property managers, tenants, owners, and vendors, including mobile information and SMS consent records."
      path={LEGAL_INFO.privacyPath}
    >
      <LegalSection id="introduction" title="Introduction">
        <p>
          This Privacy Policy explains how {LEGAL_INFO.companyName} ("Aptura," "we," "us," or "our")
          collects, uses, discloses, and protects information when property managers, tenants,
          property owners, vendors, and other users ("you") access or use our property management
          platform and related services (the "Services").
        </p>
      </LegalSection>

      <LegalSection id="information-we-collect" title="Information We Collect">
        <p>We collect information you provide directly and information generated through your use of the Services, including:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><span className="font-medium text-brand-foreground">Property data:</span> addresses, unit details, property attributes, and related listing information.</li>
          <li><span className="font-medium text-brand-foreground">Lease data:</span> lease terms, tenancy dates, applications, and lease documents.</li>
          <li><span className="font-medium text-brand-foreground">Maintenance data:</span> work orders, maintenance requests, vendor assignments, and repair history.</li>
          <li><span className="font-medium text-brand-foreground">Payment data:</span> rent payment records, invoices, and payout information. Card and bank account details are processed by our payment service providers and are not stored in full on our systems.</li>
          <li><span className="font-medium text-brand-foreground">Account data:</span> name, email address, phone number, role (property manager, tenant, owner, or vendor), and login credentials.</li>
          <li><span className="font-medium text-brand-foreground">Device data:</span> IP address, browser type, operating system, and usage data collected automatically when you access the Services.</li>
          <li><span className="font-medium text-brand-foreground">Communication data:</span> messages, support requests, and correspondence exchanged through the Services, including SMS text messages as described in our{' '}
            <Link to={LEGAL_INFO.smsPath} className="text-brand-primary hover:text-brand-primary-hover font-medium">SMS Terms</Link>.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="how-we-use-information" title="How We Use Information">
        <p>We use the information described above to:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Provide, operate, and maintain the Services, including lease administration, rent collection, and maintenance coordination.</li>
          <li>Facilitate communication between property managers, tenants, owners, and vendors.</li>
          <li>Process payments and payouts.</li>
          <li>Send account notices, service updates, and support responses, including by SMS where you have consented.</li>
          <li>Monitor, secure, and improve the Services, and detect and prevent fraud or misuse.</li>
          <li>Comply with legal obligations.</li>
        </ul>
      </LegalSection>

      <LegalSection id="service-providers" title="Service Providers">
        <p>
          We share information with third-party service providers who perform services on our behalf,
          such as payment processing, cloud hosting, messaging and SMS delivery, and customer support
          tooling. These service providers are authorized to use your information only as necessary to
          provide services to Aptura and are contractually obligated to protect your information.
        </p>
        <p>We do not sell your personal information.</p>
      </LegalSection>

      <LegalSection id="security" title="Security">
        <p>
          We use administrative, technical, and physical safeguards designed to protect information
          against unauthorized access, alteration, disclosure, or destruction. No method of transmission
          or storage is completely secure, and we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection id="data-retention" title="Data Retention">
        <p>
          We retain information for as long as necessary to provide the Services, comply with our legal
          obligations, resolve disputes, and enforce our agreements. Retention periods vary depending on
          the type of data and applicable legal or regulatory requirements.
        </p>
      </LegalSection>

      <LegalSection id="your-rights" title="Your Rights and Choices">
        <p>
          Depending on your location, you may have rights to access, correct, delete, or restrict the use
          of your personal information. You may also update certain account information directly within
          the Services or by contacting us at{' '}
          <a href={`mailto:${LEGAL_INFO.supportEmail}`} className="text-brand-primary hover:text-brand-primary-hover font-medium">{LEGAL_INFO.supportEmail}</a>.
        </p>
      </LegalSection>

      <LegalSection id="childrens-privacy" title="Children's Privacy">
        <p>
          The Services are not directed to children, and we do not knowingly collect personal information
          from children. If you believe a child has provided us with personal information, please contact
          us so we can take appropriate action.
        </p>
      </LegalSection>

      <LegalSection id="mobile-sms-consent" title="Mobile Information and SMS Consent" highlight>
        <p className="font-medium text-brand-foreground">
          Mobile information, including phone numbers and SMS consent records, will not be sold, rented,
          or shared with third parties or affiliates for their marketing or promotional purposes.
        </p>
        <p>
          Messaging service providers that help us deliver text messages may process your mobile
          information solely to transmit messages on Aptura's behalf and are not permitted to use that
          information for their own marketing purposes. For details about SMS opt-in, message content,
          and how to opt out, see our{' '}
          <Link to={LEGAL_INFO.smsPath} className="text-brand-primary hover:text-brand-primary-hover font-medium">SMS Terms and Opt-In Disclosure</Link>.
        </p>
      </LegalSection>

      <LegalSection id="updates" title="Updates to This Policy">
        <p>
          We may update this Privacy Policy from time to time. We will revise the "Last updated" date at
          the top of this page when we make changes. Your continued use of the Services after an update
          constitutes acceptance of the revised policy.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact Us">
        <p>
          If you have questions about this Privacy Policy or how we handle your information, contact us at:
        </p>
        <p>
          {LEGAL_INFO.companyName}<br />
          Email: <a href={`mailto:${LEGAL_INFO.supportEmail}`} className="text-brand-primary hover:text-brand-primary-hover font-medium">{LEGAL_INFO.supportEmail}</a><br />
          Mailing Address: {LEGAL_INFO.mailingAddress}
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
};

export default PrivacyPolicy;
