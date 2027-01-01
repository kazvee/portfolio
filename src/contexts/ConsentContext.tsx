import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from 'react';

import posthog from '../lib/posthog';

export type ConsentStatus = 'pending' | 'granted' | 'denied';

interface ConsentContextValue {
    status: ConsentStatus;
    accept: () => void;
    reject: () => void;
}

const ConsentContext = createContext<ConsentContextValue | undefined>(
    undefined
);

function getInitialConsent(): ConsentStatus {
    if (!import.meta.env.VITE_POSTHOG_PROJECT_TOKEN) {
        return 'pending';
    }

    return posthog.get_explicit_consent_status();
}

export function ConsentProvider({ children }: { children: ReactNode }) {
    const [status, setStatus] = useState<ConsentStatus>(getInitialConsent);

    const accept = () => {
        if (import.meta.env.VITE_POSTHOG_PROJECT_TOKEN) {
            posthog.opt_in_capturing();
        }

        setStatus('granted');
    };

    const reject = () => {
        if (import.meta.env.VITE_POSTHOG_PROJECT_TOKEN) {
            posthog.opt_out_capturing();
        }

        setStatus('denied');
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
