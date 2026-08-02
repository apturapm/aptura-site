import React from 'react';
import { Link } from 'react-router-dom';
import LegalPageLayout, { LegalSection } from '../../components/legal/LegalPageLayout';
import { LEGAL_INFO } from '../../constants';

const TermsOfService: React.FC = () => {
  return (
    <LegalPageLayout
      title="Terms of Service"
      description="The terms that govern use of the Aptura property management platform by property managers, tenants, owners, and vendors."
      path={LEGAL_INFO.termsPath}
    >
      <LegalSection id="acceptance" title="Acceptance of Terms">
        <p>
          These Terms of Service ("Terms") govern your access to and use of the {LEGAL_INFO.companyName}
          {' '}property management platform and related services (the "Services"). By creating an account
          or otherwise using the Services, you agree to be bound by these Terms.
        </p>
      </LegalSection>

      <LegalSection id="eligibility" title="Eligibility">
        <p>
          You must be able to form a legally binding contract to use the Services. You represent that
          the information you provide when creating an account is accurate and that you have the
          authority to act in the capacity you register under (for example, as a property manager,
          tenant, owner, or vendor).
        </p>
      </LegalSection>

      <LegalSection id="accounts" title="Accounts">
        <p>
          You are responsible for maintaining the confidentiality of your account credentials and for
          all activity that occurs under your account. Notify us promptly of any unauthorized use of
          your account.
        </p>
      </LegalSection>

      <LegalSection id="aptura-services" title="Aptura Services">
        <p>
          Aptura provides a platform that helps property managers and owners administer leases, collect
          rent, coordinate maintenance, and communicate with tenants and vendors, including AI-assisted
          tools designed to support these tasks. Aptura is not a party to leases, vendor agreements, or
          other arrangements between users, and does not act as a property manager, broker, or landlord
          unless expressly stated otherwise.
        </p>
      </LegalSection>

      <LegalSection id="acceptable-use" title="Acceptable Use">
        <p>You agree not to:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Use the Services for any unlawful purpose or in violation of any applicable housing, consumer protection, or communications law.</li>
          <li>Interfere with or disrupt the integrity or performance of the Services.</li>
          <li>Attempt to gain unauthorized access to the Services or related systems.</li>
          <li>Submit false, misleading, or fraudulent information through the Services.</li>
          <li>Use the Services to harass, threaten, or discriminate against another user.</li>
        </ul>
      </LegalSection>

      <LegalSection id="roles" title="Roles of Property Managers, Tenants, Owners, and Vendors">
        <ul className="list-disc pl-6 space-y-2">
          <li><span className="font-medium text-brand-foreground">Property managers</span> use the Services to administer properties, leases, maintenance, and communications on behalf of owners.</li>
          <li><span className="font-medium text-brand-foreground">Tenants</span> use the Services to submit maintenance requests, make payments, and communicate with their property manager.</li>
          <li><span className="font-medium text-brand-foreground">Owners</span> use the Services to review property performance, payouts, and reporting provided by their property manager.</li>
          <li><span className="font-medium text-brand-foreground">Vendors</span> use the Services to receive, accept, and complete maintenance work orders and related communications.</li>
        </ul>
        <p>
          Each user is responsible for the accuracy of the information they submit and for fulfilling
          their own obligations under any lease, management, or vendor agreement independent of Aptura.
        </p>
      </LegalSection>

      <LegalSection id="payments" title="Payments">
        <p>
          Certain features of the Services facilitate rent payments, vendor payments, and owner payouts
          through third-party payment processors. You authorize Aptura and its payment processors to
          process transactions you initiate through the Services. Aptura is not responsible for delays
          or errors caused by banks, card networks, or payment processors.
        </p>
      </LegalSection>

      <LegalSection id="third-party-services" title="Third-Party Services">
        <p>
          The Services may integrate with or link to third-party services, including payment processors
          and messaging providers. Aptura is not responsible for the content, policies, or practices of
          any third-party service. Your use of third-party services is subject to their own terms.
        </p>
      </LegalSection>

      <LegalSection id="ai-assisted-features" title="AI-Assisted Features">
        <p>
          Some features of the Services use artificial intelligence to assist with tasks such as
          maintenance triage, tenant communication, or reporting. AI-assisted outputs are provided to
          support, not replace, human judgment, and you are responsible for reviewing and confirming any
          AI-assisted output before relying on it.
        </p>
      </LegalSection>

      <LegalSection id="intellectual-property" title="Intellectual Property">
        <p>
          Aptura and its licensors retain all rights, title, and interest in and to the Services,
          including all associated software, designs, and content, other than content you submit. You
          are granted a limited, non-transferable license to access and use the Services in accordance
          with these Terms.
        </p>
      </LegalSection>

      <LegalSection id="suspension-termination" title="Suspension and Termination">
        <p>
          We may suspend or terminate your access to the Services if you violate these Terms or if we
          reasonably believe your use of the Services poses a risk to Aptura, other users, or third
          parties. You may stop using the Services at any time.
        </p>
      </LegalSection>

      <LegalSection id="disclaimers" title="Disclaimers">
        <p>
          The Services are provided "as is" and "as available" without warranties of any kind, whether
          express or implied. Aptura does not warrant that the Services will be uninterrupted, error-free,
          or free of harmful components.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="Limitation of Liability">
        <p>
          To the extent permitted by applicable law, Aptura will not be liable for indirect, incidental,
          special, consequential, or punitive damages arising from your use of the Services. This section
          does not limit any liability that cannot be limited under applicable law.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Changes to These Terms">
        <p>
          We may update these Terms from time to time. We will revise the "Last updated" date at the top
          of this page when we make changes. Continued use of the Services after an update constitutes
          acceptance of the revised Terms.
        </p>
      </LegalSection>

      <LegalSection id="sms" title="SMS Terms" highlight>
        <p>
          If you opt in to receive text messages from Aptura, that communication is governed by our{' '}
          <Link to={LEGAL_INFO.smsPath} className="text-brand-primary hover:text-brand-primary-hover font-medium">SMS Terms and Opt-In Disclosure</Link>, which describes the types of messages sent,
          how to opt in and opt out, and related disclosures.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact Us">
        <p>If you have questions about these Terms, contact us at:</p>
        <p>
          {LEGAL_INFO.companyName}<br />
          Email: <a href={`mailto:${LEGAL_INFO.supportEmail}`} className="text-brand-primary hover:text-brand-primary-hover font-medium">{LEGAL_INFO.supportEmail}</a><br />
          Mailing Address: {LEGAL_INFO.mailingAddress}
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
};

export default TermsOfService;
