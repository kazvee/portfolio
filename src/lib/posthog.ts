const projectToken = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN;
const apiHost = import.meta.env.VITE_POSTHOG_HOST;

// Start downloading PostHog immediately, but keep it in a separate chunk.
const posthogPromise = projectToken
    ? import('posthog-js').then(({ default: posthog }) => {
        posthog.init(projectToken, {
            api_host: apiHost || 'https://eu.i.posthog.com',
            cookieless_mode: 'on_reject',
            defaults: '2026-08-30',
            capture_pageview: true,
            capture_pageleave: true,
            autocapture: true,
        });

        return posthog;
    })
    : null;

export async function getExplicitConsentStatus() {
    if (!posthogPromise) {
        return 'pending' as const;
    }

    const posthog = await posthogPromise;
    return posthog.get_explicit_consent_status();
}

export async function optInCapturing() {
    if (!posthogPromise) return;

    const posthog = await posthogPromise;
    posthog.opt_in_capturing();
}

export async function optOutCapturing() {
    if (!posthogPromise) return;

    const posthog = await posthogPromise;
    posthog.opt_out_capturing();
}

if (!projectToken && import.meta.env.DEV) {
    console.info(
        '[PostHog] Missing VITE_POSTHOG_PROJECT_TOKEN. Analytics disabled.'
    );
}
