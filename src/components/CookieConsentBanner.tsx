import { useConsent } from '../contexts/ConsentContext';

export default function CookieConsentBanner() {
    const { status, accept, reject } = useConsent();

    if (status !== 'pending') {
        return null;
    }

    const acceptButtonClass =
        'inline-block w-full sm:w-fit rounded-full px-5 py-2 text-white bg-gradient-to-br from-pink-900 to-pink-700 hover:from-pink-700 hover:to-pink-900 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:ring-offset-2 focus:ring-offset-[#170E1B] transition-colors';

    const rejectButtonClass =
        'inline-block w-full sm:w-fit rounded-full border border-white/40 px-5 py-2 text-white/80 bg-transparent hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-pink-300 focus:ring-offset-2 focus:ring-offset-[#170E1B] transition-colors';

    return (
        <aside
            role="dialog"
            aria-label="Cookie and analytics preferences"
            aria-describedby="cookie-consent-description"
            className="fixed bottom-0 left-0 right-0 z-[60] border-t border-[#B6688A] bg-[#170E1B] p-5 text-white shadow-2xl"
        >
            <div className="container mx-auto flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                    <h2 className="mb-2 text-lg font-semibold">
                        Your privacy matters
                    </h2>

                    <p
                        id="cookie-consent-description"
                        className="text-sm leading-relaxed"
                    >
                        This portfolio uses analytics to understand visitor activity. You can choose whether to allow optional tracking.
                    </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={reject}
                        className={rejectButtonClass}
                    >
                        Reject optional tracking
                    </button>

                    <button
                        type="button"
                        onClick={accept}
                        className={acceptButtonClass}
                    >
                        Accept optional tracking
                    </button>
                </div>
            </div>
        </aside>
    );
}
