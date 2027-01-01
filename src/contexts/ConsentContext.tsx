import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from 'react';

import {
    getExplicitConsentStatus,
    optInCapturing,
    optOutCapturing,
} from '../lib/posthog';

export type ConsentStatus = 'pending' | 'granted' | 'denied';

interface ConsentContextValue {
    status: ConsentStatus;
    accept: () => void;
    reject: () => void;
}

const ConsentContext = createContext<ConsentContextValue | undefined>(
    undefined
);

export function ConsentProvider({ children }: { children: ReactNode }) {
    const [status, setStatus] = useState<ConsentStatus>('pending');
    const hasUserDecision = useRef(false);

    useEffect(() => {
        let isMounted = true;

        getExplicitConsentStatus()
            .then((consentStatus) => {
                if (isMounted && !hasUserDecision.current) {
                    setStatus(consentStatus);
                }
            })
            .catch((error) => {
                console.error('[PostHog] Failed to read consent status:', error);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    const accept = () => {
        hasUserDecision.current = true;
        setStatus('granted');

        void optInCapturing().catch((error) => {
            console.error('[PostHog] Failed to enable capturing:', error);
        });
    };

    const reject = () => {
        hasUserDecision.current = true;
        setStatus('denied');

        void optOutCapturing().catch((error) => {
            console.error('[PostHog] Failed to disable capturing:', error);
        });
    };

    return (
        <ConsentContext.Provider value={{ status, accept, reject }}>
            {children}
        </ConsentContext.Provider>
    );
}

export function useConsent() {
    const context = useContext(ConsentContext);

    if (!context) {
        throw new Error('useConsent must be used within a ConsentProvider');
    }

    return context;
}
