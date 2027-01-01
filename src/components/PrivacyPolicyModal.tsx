import React from 'react';
import { createPortal } from 'react-dom';
import { useConsent } from '../contexts/ConsentContext';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { accept, reject } = useConsent();

  if (!isOpen) return null;

  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.currentTarget === event.target) {
      onClose();
    }
  };

  const acceptButtonClass =
    'inline-block w-full sm:w-fit rounded-full px-5 py-2 text-white bg-gradient-to-br from-pink-900 to-pink-700 hover:from-pink-700 hover:to-pink-900 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:ring-offset-2 focus:ring-offset-[#170E1B] transition-colors';

  const rejectButtonClass =
    'inline-block w-full sm:w-fit rounded-full border border-white/40 px-5 py-2 text-white/80 bg-transparent hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-pink-300 focus:ring-offset-2 focus:ring-offset-[#170E1B] transition-colors';

  return createPortal(
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
      onClick={handleOverlayClick}
    >
      <div
        className="relative bg-[#482B56] rounded-lg w-full max-w-[80vw] max-h-[80vh] p-4 flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-policy-title"
        aria-describedby="privacy-policy-content"
      >
        <header className="flex justify-between items-center mb-4">
          <h2 id="privacy-policy-title" className="text-xl font-semibold">
            Privacy Policy
          </h2>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-10 h-10 border rounded-full border-purple-500 bg-pink-200 hover:border-pink-500 hover:bg-pink-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50"
            aria-label="Close modal"
          >
            <span className="text-xl">✖️</span>
          </button>
        </header>

        <main
          id="privacy-policy-content"
          className="overflow-y-auto max-h-[70vh] p-4 text-sm text-white border border-pink-500 rounded-lg"
        >
          <section className="mb-6">
            <h3 className="text-xl font-semibold mb-2">hCaptcha</h3>
            <p>
              This site uses the hCaptcha security service (hereinafter
              &quot;hCaptcha&quot;). This service is provided by Intuition
              Machines, Inc., a Delaware US Corporation (&quot;IMI&quot;).
              hCaptcha is used to check whether user actions (such as submitting
              a contact form) meet security requirements. To do this, hCaptcha
              analyzes the behavior of the website visitor based on various
              characteristics. This analysis starts automatically as soon as the
              visitor enters a part of the website with hCaptcha enabled. For
              the analysis, hCaptcha evaluates various information (e.g. IP
              address, how long the visitor has been on the website, or mouse
              movements made by the user). The data collected during the
              analysis will be forwarded to IMI. hCaptcha analysis in the
              &quot;invisible mode&quot; may take place completely in the
              background. Website visitors are not advised that such an analysis
              is taking place if they are not shown a challenge. Data processing
              is based on Art. 6(1)(b) of the GDPR: the processing of personal
              data is necessary for the performance of a contract to which the
              website visitor is party (for example, the website terms) or in
              order to take steps at the request of the website visitor prior to
              entering into a contract. This site needs to ensure that it is
              interacting with a human, not a bot, and that activities performed
              by the user are not related to fraud or abuse. In addition,
              processing may also be based on Art. 6(1)(f) of the GDPR: this
              site has a legitimate interest in protecting against abusive
              automated crawling, spam, and other forms of abuse that can harm
              the site or other visitors. IMI acts as a &quot;data
              processor&quot; acting on behalf of its customers as defined under
              the GDPR, and a &quot;service provider&quot; for the purposes of
              the California Consumer Privacy Act (CCPA). For more information
              about hCaptcha&apos;s privacy policy and terms of use, please
              visit the following links:
              <a
                href="https://www.hcaptcha.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-500 hover:text-pink-600 ml-1"
              >
                hCaptcha Privacy Policy
              </a>{' '}
              and
              <a
                href="https://www.hcaptcha.com/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-500 hover:text-pink-600 ml-1"
              >
                hCaptcha Terms of Use
              </a>
              .
            </p>
          </section>

          <section className="mb-6">
            <h3 className="text-xl font-semibold mb-2">Contact Form</h3>
            <p>
              If you choose to contact me using the form on this site, your
              email address and message will be sent to me so I can reply, if a
              reply is needed. I do not use this information for any other
              purpose, and I don&apos;t share it with anyone.
            </p>
          </section>

          <section className="mb-6">
            <h3 className="text-xl font-semibold mb-2">Analytics & Cookies</h3>
            <p>
              This site uses{' '}
              <a
                href="https://posthog.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-500 hover:text-pink-600"
              >
                PostHog
              </a>{' '}
              and{' '}
              <a
                href="https://www.cloudflare.com/products/web-analytics/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-500 hover:text-pink-600 ml-1"
              >
                Cloudflare Web Analytics
              </a>{' '}
              to understand how visitors interact with the site and improve the user experience.
              <br />
              <strong className="text-[#B6688A]">PostHog:</strong>{' '}
              Optional persistent tracking is enabled only when you accept.
              If you reject, PostHog uses cookieless measurement instead. This
              may still process information about your visit.
              <br />
              <strong className="text-[#B6688A]">
                Cloudflare Web Analytics:
              </strong>{' '}
              Collects pageviews, referrers, and general location. Operates in
              cookieless mode and stores no personal information.
              <br />
              <br />
              Essential cookies may still be used for security and
              functionality (like hCaptcha), but no personal information is
              stored without your consent.
            </p>

            <div className="flex flex-wrap justify-end gap-3 mt-4">
              <button
                type="button"
                onClick={() => {
                  reject();
                  onClose();
                }}
                className={rejectButtonClass}
              >
                Reject optional tracking
              </button>
              <button
                type="button"
                onClick={() => {
                  accept();
                  onClose();
                }}
                className={acceptButtonClass}
              >
                Accept optional tracking
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>,
    document.body,
  );
};

export default PrivacyPolicyModal;
