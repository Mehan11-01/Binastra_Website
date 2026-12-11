'use strict';

(() => {
  const storageKey = 'cochrane-ad-measurement';
  const params = new URLSearchParams(window.location.search);

  function readClickIds(values) {
    const ids = {};
    for (const name of ['gclid', 'gbraid', 'wbraid']) {
      const value = values?.[name];
      if (typeof value === 'string' && /^[A-Za-z0-9_-]{1,512}$/.test(value)) ids[name] = value;
    }
    return Object.keys(ids).length ? ids : null;
  }

  const landingIds = readClickIds({
    gclid: params.get('gclid'),
    gbraid: params.get('gbraid'),
    wbraid: params.get('wbraid')
  });
  function readSavedChoice() {
    try {
      return JSON.parse(window.sessionStorage.getItem(storageKey));
    } catch {
      return null;
    }
  }

  const saved = readSavedChoice();
  let preference = ['allow', 'deny'].includes(saved?.preference) ? saved.preference : null;
  let clickIds = preference === 'allow' ? landingIds ?? readClickIds(saved?.clickIds) : null;

  function save() {
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify({ preference, clickIds }));
    } catch {
      // Keep the choice and attribution in memory for this page.
    }
  }

  if (preference === 'allow' && landingIds) save();

  window.cochraneAdsAttribution = {
    get() {
      return {
        ads_attribution_consent: preference === 'allow',
        gclid: clickIds?.gclid ?? null,
        gbraid: clickIds?.gbraid ?? null,
        wbraid: clickIds?.wbraid ?? null
      };
    }
  };

  if (landingIds && preference === null) {
    document.querySelector('.skip-link').insertAdjacentHTML('afterend', `
      <aside class="ad-measurement-notice" aria-labelledby="ad-measurement-title">
        <div class="container">
          <div>
            <strong id="ad-measurement-title">Advertising measurement</strong>
            <p>Allow us to use an ad click identifier to measure website enquiries during this visit?</p>
          </div>
          <div class="ad-measurement-actions">
            <button class="btn btn-outline" type="button" data-ad-measurement="deny">Decline</button>
            <button class="btn btn-outline" type="button" data-ad-measurement="allow">Allow</button>
            <a href="privacy-policy.html#ad-measurement">Privacy options</a>
          </div>
        </div>
      </aside>
    `);
  }

  const choices = [...document.querySelectorAll('[data-ad-measurement]')];
  function displayChoice() {
    for (const button of choices) {
      button.setAttribute('aria-pressed', String(button.dataset.adMeasurement === preference));
    }
    if (preference) document.querySelector('.ad-measurement-notice')?.remove();
  }

  displayChoice();
  for (const button of choices) {
    button.addEventListener('click', () => {
      preference = button.dataset.adMeasurement;
      clickIds = preference === 'allow' ? landingIds ?? clickIds : null;
      save();
      displayChoice();
    });
  }

  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    const latest = readSavedChoice();
    if (!latest) return;
    preference = latest.preference;
    clickIds = preference === 'allow' ? readClickIds(latest.clickIds) ?? landingIds : null;
    if (clickIds && !latest.clickIds) save();
    displayChoice();
  });
})();
