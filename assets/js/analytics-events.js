(function (window) {
    'use strict';

    var EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    // +international, e.g. +1 415 555 2671 or +44 20 7123 4567
    var INTL_PHONE_RE = /\+\d{1,3}(?:[\s.-]?\d{2,4}){2,5}/g;
    // NANP with separators, optional leading 1, e.g. (415) 555-2671, 415-555-2671
    var NANP_PHONE_RE = /(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/g;
    // 10 consecutive digits, not part of a longer number (keep the leading non-digit)
    var BARE_PHONE_RE = /(^|[^\d])(\d{10})(?!\d)/g;

    function redactPhones(text) {
        var sanitized = text.replace(INTL_PHONE_RE, function (match) {
            var digits = match.replace(/\D/g, '');
            return (digits.length >= 10 && digits.length <= 15) ? '[phone]' : match;
        });
        sanitized = sanitized.replace(NANP_PHONE_RE, '[phone]');
        sanitized = sanitized.replace(BARE_PHONE_RE, '$1[phone]');
        return sanitized;
    }

    function redactQueryText(text) {
        var sanitized = String(text == null ? '' : text).trim();
        sanitized = sanitized.replace(EMAIL_RE, '[email]');
        sanitized = redactPhones(sanitized);
        if (sanitized.length > 100) {
            sanitized = sanitized.slice(0, 100);
        }
        return sanitized;
    }

    function trackEvent(name, params) {
        if (typeof window.gtag === 'function') {
            window.gtag('event', name, params || {});
        }
    }

    window.siteAnalytics = window.siteAnalytics || {};
    window.siteAnalytics.trackEvent = trackEvent;
    window.siteAnalytics.redactQueryText = redactQueryText;
})(window);
