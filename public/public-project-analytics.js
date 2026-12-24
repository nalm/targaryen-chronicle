(() => {
  const publicUrl = new URL('https://targaryen.nalm.info/');
  if (location.origin !== publicUrl.origin || location.pathname !== publicUrl.pathname) return;

  const measurementId = 'G-XLD3LC04LS';
  const projectId = 'targaryen';
  const preference = 'nalm-analytics:' + projectId;
  const disabled = 'ga-disable-' + measurementId;
  let allowed = false;
  let started = false;
  try { allowed = localStorage.getItem(preference) === 'yes'; } catch { /* Session only. */ }

  // Cloudflare counts public entries independently of the optional Google tag.
  const cfPreference = preference + ':cloudflare';
  const blocked = globalThis.navigator?.globalPrivacyControl === true || globalThis.navigator?.doNotTrack === '1' ||
    window.doNotTrack === '1' || globalThis.navigator?.msDoNotTrack === '1';
  function choice() {
    if (blocked) return false;
    try {
      const value = localStorage.getItem(cfPreference) ?? localStorage.getItem(preference);
      return value === null || value === 'yes';
    } catch {
      return null;
    }
  }
  let cfAllowed = choice() === true;
  // Only use public sharing tags to decide eligibility. Never send or persist them.
  function publicShare(url) {
    if (url.username || url.password || (url.hash && url.hash !== '#_=_')) return false;
    const seen = new Set();
    for (const [name, value] of url.searchParams) {
      const key = name.toLowerCase();
      if (seen.has(key) || !value || value.length > 1024) return false;
      seen.add(key);
      if (/^utm_(source|medium|campaign|id|term|content|source_platform|creative_format|marketing_tactic)$/.test(key)) {
        if (!/^[\p{L}\p{N} ._~-]+$/u.test(value)) return false;
      } else if (/^(fbclid|igsh|igshid|mibextid|twclid|xmt|si|t)$/.test(key)) {
        if (!/^[A-Za-z0-9._~+\/-]+={0,2}$/.test(value)) return false;
      } else if (key === 's') {
        if (!/^\d{1,3}$/.test(value)) return false;
      } else if (/^(ref|from|source|share)$/.test(key)) {
        if (!/^(threads(?:\.net|\.com)?|instagram|ig|facebook|fb|x|twitter|kakao|kakaotalk|kakao_link|kakaolink|카카오톡)$/i.test(value)) return false;
      } else {
        return false;
      }
    }
    // X shares may include the s/t pair. A lone t can refer to a private token.
    return seen.has('s') === seen.has('t');
  }
  function count() {
    if (!choice() || window.top !== window || window.__nalmCounted ||
        document.prerendering || typeof fetch !== 'function') return;
    const url = new URL(location.href);
    if (url.origin !== publicUrl.origin ||
        url.pathname !== publicUrl.pathname || !publicShare(url)) return;
    window.__nalmCounted = true;
    let visit = 1;
    try {
      if (document.referrer && new URL(document.referrer).hostname === location.hostname) visit = 0;
    } catch {}
    try {
      fetch('https://nalm-work-stats.nalm.workers.dev/collect', {
        method: 'POST', credentials: 'omit', mode: 'cors', redirect: 'error',
        referrerPolicy: 'no-referrer', keepalive: true, cache: 'no-store',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ s: projectId, v: visit })
      }).catch(() => {});
    } catch {}
  }
  if (document.prerendering) {
    document.addEventListener?.('prerenderingchange', count, { once: true });
  } else {
    count();
  }

  const settings = document.createElement('details');
  settings.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:1000;max-width:min(19rem,calc(100vw - 16px));background:#fff;color:#202124;border:1px solid #c5c8cd;border-radius:6px;padding:4px 7px;font:12px/1.5 system-ui,sans-serif;box-shadow:0 1px 4px #0002;text-align:left';
  const label = document.createElement('summary');
  label.textContent = '방문 통계';
  const explanation = document.createElement('p');
  explanation.textContent = 'Cloudflare는 분석 쿠키 없이 공개 화면의 방문 수를 집계합니다. Google은 허용할 때만 분석 쿠키를 사용합니다.';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  const cfToggle = document.createElement('button');
  cfToggle.type = 'button';
  const cfStatus = document.createElement('span');
  cfStatus.setAttribute('role', 'status');
  function updateCf() {
    cfToggle.textContent = cfAllowed ? 'Cloudflare 통계 끄기' : 'Cloudflare 통계 켜기';
  }
  cfToggle.addEventListener('click', () => {
    try {
      localStorage.setItem(cfPreference, cfAllowed ? 'no' : 'yes');
      cfAllowed = !cfAllowed;
      cfStatus.textContent = ' 다음 방문부터 적용됩니다.';
      updateCf();
    } catch { cfStatus.textContent = ' 저장하지 못했습니다. 브라우저의 저장 설정을 확인해 주세요.'; }
  });
  updateCf();
  if (blocked || choice() === null) {
    cfToggle.hidden = true;
    cfStatus.textContent = ' 브라우저 설정에 따라 Cloudflare 통계를 수집하지 않습니다.';
  }
  settings.append(label, explanation, cfToggle, toggle, cfStatus);
  document.body.append(settings);

  function update() {
    toggle.textContent = allowed ? 'Google 통계 끄기' : 'Google 통계 허용';
    window[disabled] = !allowed;
    if (!allowed || started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    const referrer = document.referrer ? new URL(document.referrer).origin + '/' : '';
    const context = { page_location: publicUrl.href, page_referrer: referrer, page_title: document.title };
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    gtag('set', {
      ...context,
      project_id: projectId,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    gtag('event', 'project_view', { ...context, project_id: projectId, send_to: measurementId });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-N6JFFJ7';
    document.head.append(tag);
  }

  toggle.addEventListener('click', () => {
    allowed = !allowed;
    try { if (localStorage.getItem(cfPreference) === null) localStorage.setItem(cfPreference, cfAllowed ? 'yes' : 'no'); } catch { /* Keep the existing choice. */ }
    try { localStorage.setItem(preference, allowed ? 'yes' : 'no'); } catch { /* Session only. */ }
    update();
    settings.open = false;
  });
  update();
})();
