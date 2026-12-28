const measurementId = document.documentElement.dataset.ga4Id;

if (measurementId) {
  const preferenceKey = 'puertoprincesabaywalk:analytics-consent';
  const disableKey = 'ga-disable-' + measurementId;
  const settings = document.querySelector('[data-analytics-settings]');
  const status = document.querySelector('[data-analytics-status]');
  const allowButton = settings?.querySelector('[data-analytics-choice="granted"]');
  const essentialButton = settings?.querySelector('[data-analytics-choice="denied"]');
  let tag;
  const storageError = settings?.querySelector('[data-analytics-error]');
  let revokedInThisPage = false;
  let reloadRequested = false;

  function hasConsent() {
    try {
      return !revokedInThisPage && localStorage.getItem(preferenceKey) === 'granted';
    } catch {
      return false;
    }
  }

  function updateSettings(granted) {
    if (status) {
      status.textContent = granted ? status.dataset.enabledLabel : status.dataset.disabledLabel;
      status.classList.toggle('bg-green-deep/10', granted);
      status.classList.toggle('text-green-deep', granted);
      status.classList.toggle('bg-charcoal/10', !granted);
      status.classList.toggle('text-charcoal/60', !granted);
    }
    if (allowButton) {
      allowButton.disabled = granted;
    }
  }

  function expireAnalyticsCookies() {
    const productionDomain = 'puertoprincesabaywalk.com';
    const domains = new Set(['', location.hostname]);
    if (location.hostname.endsWith('.' + productionDomain)) {
      domains.add(productionDomain);
    }
    for (const name of ['_ga', '_ga_' + measurementId.slice(2)]) {
      for (const domain of domains) {
        const suffix = domain ? '; Domain=' + domain : '';
        document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax' + suffix;
      }
    }
  }

  function loadAnalytics() {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }

    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });

    tag = document.createElement('script');
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
    tag.async = true;
    document.head.appendChild(tag);
  }

  function syncConsent(reloadOnRevoke = true) {
    const granted = hasConsent();
    window[disableKey] = !granted;
    updateSettings(granted);

    if (granted) {
      if (!tag) loadAnalytics();
      return;
    }

    expireAnalyticsCookies();
    if (tag) {
      tag.remove();
      if (reloadOnRevoke && !reloadRequested) {
        reloadRequested = true;
        window.location.reload();
      }
    }
  }

  function setConsent(granted) {
    if (!granted) {
      revokedInThisPage = true;
      window[disableKey] = true;
    }

    let saved = false;
    try {
      localStorage.setItem(preferenceKey, granted ? 'granted' : 'denied');
      saved = true;
    } catch {
      if (!granted) {
        try {
          localStorage.removeItem(preferenceKey);
          saved = true;
        } catch {
          // Keep analytics disabled in this document if storage is unavailable.
        }
      }
    }

    if (saved) revokedInThisPage = false;
    syncConsent(saved);
    if (storageError) storageError.hidden = saved;
  }

  allowButton?.addEventListener('click', () => setConsent(true));
  essentialButton?.addEventListener('click', () => setConsent(false));
  window.addEventListener('storage', (event) => {
    if (event.key === preferenceKey || event.key === null) syncConsent();
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) syncConsent();
  });

  syncConsent();
  if (settings) settings.hidden = false;
}
