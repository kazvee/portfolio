import posthog from 'posthog-js'

const projectToken = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN
const apiHost = import.meta.env.VITE_POSTHOG_HOST

if (projectToken) {
    posthog.init(projectToken, {
        api_host: apiHost || 'https://eu.i.posthog.com',
        cookieless_mode: 'on_reject',
        defaults: '2026-08-30',
        capture_pageview: true,
        capture_pageleave: true,
        autocapture: true,
    })
} else if (import.meta.env.DEV) {
    console.info(
        '[PostHog] Missing VITE_POSTHOG_PROJECT_TOKEN. Analytics disabled.'
    )
}

export default posthog