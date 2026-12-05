/**
 * Cookie Consent Banner
 * SEO With Ibrar
 * Non-essential tracking (Google Tag Manager) loads only after the visitor allows it.
 * A page opts in to Tag Manager with: <meta name="gtm-id" content="GTM-XXXXXXX">
 */
(function () {
  var KEY = 'seo_cookie_consent_v1';
  var gtmLoaded = false;

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; }
  }
  function write(choice) {
    try { localStorage.setItem(KEY, JSON.stringify(choice)); } catch (e) {}
  }

  function applyConsent(choice) {
    var meta = document.querySelector('meta[name="gtm-id"]');
    if (!meta || gtmLoaded || !(choice.analytics || choice.marketing)) return;
    gtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    var ads = choice.marketing ? 'granted' : 'denied';
    gtag('consent', 'default', {
      analytics_storage: choice.analytics ? 'granted' : 'denied',
      ad_storage: ads,
      ad_user_data: ads,
      ad_personalization: ads
    });
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(meta.content);
    document.head.appendChild(s);
  }

  var css =
    '.cc-box{position:fixed;left:16px;right:16px;bottom:16px;z-index:10000;max-width:640px;margin:0 auto;max-height:calc(100vh - 32px);overflow:auto;background:#101010;color:#E5E7EB;border:1px solid #2A2A2A;border-top:3px solid #A3EA43;border-radius:14px;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.55);font:400 14px/1.6 Inter,system-ui,sans-serif;text-align:left}' +
    '.cc-box h2{margin:0 0 6px;font:800 17px/1.3 "Plus Jakarta Sans",system-ui,sans-serif;color:#fff;text-transform:none;letter-spacing:0}' +
    '.cc-box p{margin:0 0 14px;color:#C9CDD4}' +
    '.cc-row{display:flex;flex-wrap:wrap;gap:10px}' +
    '.cc-btn{flex:1 1 140px;min-height:44px;padding:10px 16px;border-radius:8px;border:1px solid #A3EA43;background:#A3EA43;color:#080808;font:800 13px "Plus Jakarta Sans",system-ui,sans-serif;cursor:pointer}' +
    '.cc-btn-ghost{background:transparent;color:#fff;border-color:#555}' +
    '.cc-opts{margin:0 0 14px;display:grid;gap:8px}' +
    '.cc-opts[hidden]{display:none}' +
    '.cc-opts label{display:flex;gap:12px;align-items:flex-start;padding:10px 12px;border:1px solid #2A2A2A;border-radius:8px;cursor:pointer}' +
    '.cc-opts input{width:18px;height:18px;margin-top:2px;accent-color:#A3EA43;flex:none}' +
    '.cc-opts strong{display:block;color:#fff}' +
    '.cc-settings{display:block;margin:12px auto 0;min-height:44px;background:none;border:0;color:#C9CDD4;text-decoration:underline;font:400 12.5px Inter,system-ui,sans-serif;cursor:pointer}' +
    'body.cc-open .seo-sticky-banner-wrap,body.cc-open .seo-sticky-bubble{display:none!important}';

  function close() {
    var box = document.getElementById('cookieConsent');
    if (box) box.remove();
    document.body.classList.remove('cc-open');
  }

  function save(analytics, marketing) {
    var before = read();
    var choice = { analytics: analytics, marketing: marketing, date: new Date().toISOString() };
    write(choice);
    close();
    // Scripts that already ran cannot be unloaded, so reload when permission is withdrawn
    if (gtmLoaded && before && ((before.analytics && !analytics) || (before.marketing && !marketing))) {
      window.location.reload();
      return;
    }
    applyConsent(choice);
  }

  function open(showOptions) {
    close();
    var saved = read() || {};
    var box = document.createElement('div');
    box.className = 'cc-box';
    box.id = 'cookieConsent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie consent');
    box.innerHTML =
      '<h2>Cookies on this website</h2>' +
      '<p>Essential storage keeps the site working. With your permission, we also use analytics and marketing cookies to understand visits and measure campaigns. You can change your choice at any time.</p>' +
      '<div class="cc-opts" id="ccOptions" hidden>' +
      '<label><input type="checkbox" checked disabled><span><strong>Essential (always on)</strong>Needed for the site to work and to remember this choice.</span></label>' +
      '<label><input type="checkbox" id="ccAnalytics"><span><strong>Analytics</strong>Helps measure how visitors use the site.</span></label>' +
      '<label><input type="checkbox" id="ccMarketing"><span><strong>Marketing</strong>Helps measure advertising and campaigns.</span></label>' +
      '</div>' +
      '<div class="cc-row">' +
      '<button type="button" class="cc-btn" id="ccAccept">Accept all</button>' +
      '<button type="button" class="cc-btn" id="ccReject">Reject all</button>' +
      '<button type="button" class="cc-btn cc-btn-ghost" id="ccPrefs" aria-expanded="false" aria-controls="ccOptions">Preferences</button>' +
      '</div>';
    document.body.appendChild(box);
    document.body.classList.add('cc-open');

    var options = box.querySelector('#ccOptions');
    var prefs = box.querySelector('#ccPrefs');
    box.querySelector('#ccAnalytics').checked = !!saved.analytics;
    box.querySelector('#ccMarketing').checked = !!saved.marketing;

    function expand() {
      options.hidden = false;
      prefs.setAttribute('aria-expanded', 'true');
      prefs.textContent = 'Save preferences';
    }
    prefs.addEventListener('click', function () {
      if (options.hidden) { expand(); return; }
      save(box.querySelector('#ccAnalytics').checked, box.querySelector('#ccMarketing').checked);
    });
    box.querySelector('#ccAccept').addEventListener('click', function () { save(true, true); });
    box.querySelector('#ccReject').addEventListener('click', function () { save(false, false); });
    if (showOptions) { expand(); box.querySelector('#ccAnalytics').focus(); }
  }

  function addSettingsLink() {
    var footer = document.querySelector('footer');
    if (!footer) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cc-settings';
    btn.textContent = 'Cookie settings';
    btn.addEventListener('click', function () { open(true); });
    footer.appendChild(btn);
  }

  function init() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    addSettingsLink();
    var saved = read();
    if (saved) applyConsent(saved);
    else open(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
