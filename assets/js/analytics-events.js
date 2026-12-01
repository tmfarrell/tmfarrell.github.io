(function (window) {
    'use strict';

    function trackEvent(name, params) {
        if (typeof window.gtag === 'function') {
            window.gtag('event', name, params || {});
        }
    }

    window.siteAnalytics = window.siteAnalytics || {};
    window.siteAnalytics.trackEvent = trackEvent;
})(window);
