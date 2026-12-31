/* Gen Z Theology — প্রিমিয়াম ক্রস-ব্রাউজার PWA ইনস্টল বার (v5.38.9 — ফাইনাল অডিটেড)
   শুধু pwa/index.html (স্টুডেন্ট অ্যাপ) ও pwa/admin.html (অ্যাডমিন প্যানেল)-এ ব্যবহৃত।
   B2 / IU D ফর্ম বা ল্যান্ডিং পেজে এর কোনো প্রভাব নেই। */
(function(global) {
  'use strict';

  var CHROME_SVG =
    '<svg class="gzi-ic-chrome" viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">' +
    '<circle cx="24" cy="24" r="22" fill="#fff"/>' +
    '<path fill="#EA4335" d="M24 4C16.3 4 9.6 8.3 6.2 14.6l8.1 14C15.1 24.4 19.2 21 24 21h18.3C39.6 11.1 32.5 4 24 4z"/>' +
    '<path fill="#34A853" d="M6.2 14.6C4.8 17.4 4 20.6 4 24c0 10.2 7.6 18.6 17.4 19.8l8.1-14C27.9 31.3 26 32 24 32c-4.5 0-8.2-3.1-9.2-7.3l-8.6-10.1z"/>' +
    '<path fill="#FBBC05" d="M24 21c3.9 0 7.1 2.5 8.3 6 .4 1.2.4 2.7-.2 4.1L21.4 43.8c.9.1 1.7.2 2.6.2 11 0 20-9 20-20 0-1-.1-2-.2-3H24z"/>' +
    '<circle cx="24" cy="24" r="9" fill="#fff"/>' +
    '<circle cx="24" cy="24" r="7" fill="#1A73E8"/>' +
    '</svg>';

  var INSTALL_SVG =
    '<svg class="gzi-ic-dl" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/>' +
    '</svg>';

  var SHARE_SVG =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px">' +
    '<path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>' +
    '</svg>';

  var GLOBE_SVG =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>' +
    '</svg>';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ব্রাউজার ও প্ল্যাটফর্ম শনাক্তকরণ (UA + Android Custom Tab referrer উভয়ই যাচাই করে) */
  function detectEnv(uaStr, opts) {
    var ua = String(uaStr || '');
    opts = opts || {};
    var platform = String(opts.platform || '');
    var maxTouch = Number(opts.maxTouchPoints || 0);
    var ref = String(opts.referrer || '');
    var isIOS = /iPad|iPhone|iPod/.test(ua) || (platform === 'MacIntel' && maxTouch > 1);
    var isAndroid = /Android/i.test(ua);

    var inAppName = '';
    /* ১) Android Chrome Custom Tab / অ্যাপ থেকে এলে document.referrer = android-app://<pkg>/ */
    if (/^android-app:\/\//i.test(ref)) {
      if (/telegram|tgweb/i.test(ref)) inAppName = 'টেলিগ্রাম';
      else if (/whatsapp/i.test(ref)) inAppName = 'হোয়াটসঅ্যাপ';
      else if (/facebook\.orca|messenger/i.test(ref)) inAppName = 'মেসেঞ্জার';
      else if (/facebook/i.test(ref)) inAppName = 'ফেসবুক';
      else if (/instagram/i.test(ref)) inAppName = 'ইনস্টাগ্রাম';
      else if (/imo/i.test(ref)) inAppName = 'ইমো';
      else if (!/com\.android\.chrome|com\.sec\.android\.app\.sbrowser|com\.microsoft\.emmx|com\.brave\.browser|com\.opera\./i.test(ref)) {
        inAppName = 'ইন-অ্যাপ ব্রাউজার';
      }
    }
    /* ২) User-Agent / Telegram WebViewProxy শনাক্তকরণ */
    if (!inAppName) {
      if (/Telegram|TGWebApp/i.test(ua) || opts.hasTelegram) inAppName = 'টেলিগ্রাম';
      else if (/WhatsApp/i.test(ua)) inAppName = 'হোয়াটসঅ্যাপ';
      else if (/Messenger/i.test(ua)) inAppName = 'মেসেঞ্জার';
      else if (/FBAN|FBAV|FB_IAB|FBIOS|FB4A/i.test(ua)) inAppName = 'ফেসবুক';
      else if (/Instagram/i.test(ua)) inAppName = 'ইনস্টাগ্রাম';
      else if (/Line\/|MicroMessenger|BytedanceWebview|Musical_ly|Snapchat|LinkedInApp|\bimo\b/i.test(ua)) inAppName = 'ইন-অ্যাপ ব্রাউজার';
      else if (isAndroid && /;\s*wv\)/i.test(ua)) inAppName = 'ইন-অ্যাপ ব্রাউজার';
    }

    var inApp = !!inAppName;
    var isFirefox = /Firefox|FxiOS/i.test(ua);
    var isSamsung = /SamsungBrowser/i.test(ua);
    var isEdge = /EdgA|EdgiOS|Edg\//i.test(ua);
    var isOpera = /OPR\/|Opera|OPT\//i.test(ua);
    var isChrome = (/Chrome|CriOS/i.test(ua)) && !isEdge && !isOpera && !isSamsung && !inApp;
    var isSafari = isIOS && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua) && !inApp;
    var isChromiumInstallable = !isIOS && !inApp && (isChrome || isEdge || isOpera || isSamsung);
    var needsChromeRedirect = isAndroid && (inApp || !isChromiumInstallable);

    return {
      isIOS: isIOS,
      isAndroid: isAndroid,
      inApp: inApp,
      inAppName: inAppName,
      isFirefox: isFirefox,
      isSamsung: isSamsung,
      isEdge: isEdge,
      isOpera: isOpera,
      isChrome: isChrome,
      isSafari: isSafari,
      isChromiumInstallable: isChromiumInstallable,
      needsChromeRedirect: needsChromeRedirect
    };
  }

  /* Android-এ সরাসরি Google Chrome-এ বর্তমান লিংক (query/ref সহ) খোলার Intent URL
     (S.browser_fallback_url ইচ্ছে করে দেওয়া হয়নি — যাতে Chrome না থাকলে একই পেজ রিলোড হয়ে Stage-2 ফলব্যাক নষ্ট না করে) */
  function buildChromeIntentUrl(href) {
    var s = String(href || '').trim();
    if (!/^https?:\/\//i.test(s)) return '';
    var scheme = /^http:\/\//i.test(s) ? 'http' : 'https';
    var clean = s.replace(/^https?:\/\//i, '');
    return 'intent://' + clean + '#Intent;scheme=' + scheme + ';action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=com.android.chrome;end';
  }

  /* Chrome না থাকলে ফোনে থাকা অন্য যেকোনো ইনস্টলযোগ্য ব্রাউজারে (Samsung / Edge / Brave / Opera) খোলার Intent URL */
  function buildAnyBrowserIntentUrl(href) {
    var s = String(href || '').trim();
    if (!/^https?:\/\//i.test(s)) return '';
    var scheme = /^http:\/\//i.test(s) ? 'http' : 'https';
    var clean = s.replace(/^https?:\/\//i, '');
    return 'intent://' + clean + '#Intent;scheme=' + scheme + ';action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end';
  }

  /* শুধুমাত্র সত্যিকারের ইনস্টল করা standalone/fullscreen PWA মোড শনাক্তকরণ
     (সতর্কতা: document.referrer === android-app:// এখানে ব্যবহার করা যাবে না, কারণ Telegram/WhatsApp-ও android-app:// পাঠায়!) */
  function checkStandalone(win) {
    win = win || (typeof window !== 'undefined' ? window : null);
    if (!win) return false;
    try {
      if (win.matchMedia) {
        if (win.matchMedia('(display-mode: standalone)').matches) return true;
        if (win.matchMedia('(display-mode: fullscreen)').matches) return true;
        if (win.matchMedia('(display-mode: minimal-ui)').matches) return true;
        if (win.matchMedia('(display-mode: window-controls-overlay)').matches) return true;
      }
      if (win.navigator && win.navigator.standalone === true) return true;
    } catch (e) {}
    return false;
  }

  /* Node-এ ইউনিট টেস্টের জন্য হেল্পার এক্সপোর্ট */
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      detectEnv: detectEnv,
      buildChromeIntentUrl: buildChromeIntentUrl,
      buildAnyBrowserIntentUrl: buildAnyBrowserIntentUrl,
      checkStandalone: checkStandalone
    };
  }
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  var cfg = window.GZ_INSTALL_CFG || {
    key: 'student',
    name: 'Gen Z Theology',
    sub: 'অ্যাপ হিসেবে ইনস্টল করুন',
    icon: 'icon-192.png'
  };

  var HIDE_KEY = 'gz_inst_hide_' + cfg.key;
  var DONE_KEY = 'gz_inst_done_' + cfg.key;

  function isStandaloneMode() {
    return checkStandalone(window);
  }

  /* অ্যাপ ইতিমধ্যেই ইনস্টল হয়ে থাকলে কিছুই দেখাবে না */
  if (isStandaloneMode()) return;

  function isDismissed() {
    try {
      var until = Number(localStorage.getItem(HIDE_KEY) || 0);
      if (until && Date.now() < until) return true;
    } catch (e) {}
    return false;
  }

  function isMarkedInstalled() {
    try { return localStorage.getItem(DONE_KEY) === '1'; } catch (e) { return false; }
  }

  var env = detectEnv(navigator.userAgent, {
    platform: navigator.platform,
    maxTouchPoints: navigator.maxTouchPoints,
    referrer: document.referrer,
    hasTelegram: !!(window.TelegramWebviewProxy || (window.Telegram && window.Telegram.WebView))
  });

  var HIDE_DAYS = env.inApp ? 1 : 3;
  var deferredPrompt = null;
  var barEl = null;
  var modalEl = null;
  var toastEl = null;
  var shown = false;
  var redirectTimers = [];

  function clearRedirectTimers() {
    while (redirectTimers.length) clearTimeout(redirectTimers.pop());
  }

  function injectStyles() {
    if (document.getElementById('gzInstStyle')) return;
    var st = document.createElement('style');
    st.id = 'gzInstStyle';
    st.textContent =
      '#gzInstBar{position:fixed;top:0;left:0;right:0;z-index:9000;' +
      'padding:calc(env(safe-area-inset-top,0px) + 7px) 10px 7px 11px;' +
      'background:linear-gradient(135deg,#081126 0%,#142857 52%,#1d4ed8 100%);' +
      'border-bottom:1px solid rgba(251,191,36,.42);' +
      'box-shadow:0 8px 28px rgba(2,6,23,.5);' +
      'display:flex;flex-direction:column;gap:5px;' +
      'font-family:"Noto Sans Bengali","Hind Siliguri",system-ui,sans-serif;' +
      'color:#fff;transform:translateY(-110%);opacity:0;' +
      'transition:transform .34s cubic-bezier(.2,.9,.25,1),opacity .28s ease;}' +
      '#gzInstBar.on{transform:translateY(0);opacity:1;}' +
      '#gzInstBar .gzi-row{display:flex;align-items:center;gap:8px;min-width:0;}' +
      '#gzInstBar .gzi-ico{width:34px;height:34px;border-radius:10px;flex:0 0 34px;' +
      'box-shadow:0 4px 12px rgba(0,0,0,.4),0 0 0 1.5px rgba(251,191,36,.58);' +
      'pointer-events:none;-webkit-user-drag:none;}' +
      '#gzInstBar .gzi-meta{flex:1;min-width:0;line-height:1.2;}' +
      '#gzInstBar .gzi-ttl{font-size:13.5px;font-weight:800;letter-spacing:.01em;color:#fff;' +
      'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:5px;}' +
      '#gzInstBar .gzi-bdg{display:inline-block;font-size:9.5px;font-weight:800;padding:1.5px 6px;border-radius:99px;' +
      'background:rgba(251,191,36,.22);color:#fde68a;border:1px solid rgba(251,191,36,.45);flex-shrink:0;}' +
      '#gzInstBar .gzi-sub{font-size:11.3px;font-weight:500;color:rgba(226,232,240,.94);line-height:1.35;' +
      'padding:3px 8px;border-radius:8px;background:rgba(2,6,23,.26);border:1px solid rgba(255,255,255,.1);}' +
      '#gzInstBar .gzi-btn{position:relative;overflow:hidden;border:0;border-radius:999px;' +
      'padding:8px 13px;min-height:36px;flex-shrink:0;cursor:pointer;text-decoration:none;' +
      'display:inline-flex;align-items:center;justify-content:center;gap:6px;' +
      'font-family:"Noto Sans Bengali","Hind Siliguri",system-ui,sans-serif;' +
      'font-size:12.2px;font-weight:800;letter-spacing:.01em;white-space:nowrap;' +
      'background:linear-gradient(135deg,#fde047 0%,#fbbf24 52%,#f59e0b 100%);color:#1c1202;' +
      'box-shadow:0 6px 18px -4px rgba(251,191,36,.72),inset 0 1px 0 rgba(255,255,255,.55);' +
      'transition:transform .14s ease,box-shadow .18s ease;}' +
      '#gzInstBar .gzi-btn:active{transform:scale(.95);}' +
      '#gzInstBar .gzi-btn::after{content:"";position:absolute;top:0;left:-75%;width:50%;height:100%;' +
      'background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);' +
      'transform:skewX(-22deg);animation:gziShine 3.2s ease-in-out infinite;}' +
      '#gzInstBar .gzi-btn.gzi-chrome{background:linear-gradient(180deg,#ffffff 0%,#f1f5f9 100%);color:#0f172a;' +
      'box-shadow:0 6px 20px -4px rgba(15,23,42,.55),0 0 0 1.5px rgba(251,191,36,.72);}' +
      '#gzInstBar .gzi-x{width:28px;height:28px;border-radius:999px;border:1px solid rgba(255,255,255,.22);' +
      'background:rgba(255,255,255,.08);color:rgba(255,255,255,.85);font-size:14px;line-height:1;' +
      'display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;cursor:pointer;padding:0;}' +
      '#gzInstBar .gzi-x:active{background:rgba(255,255,255,.2);}' +
      '@media (min-width:560px){#gzInstBar{flex-direction:row;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 8px) 14px 8px;}' +
      '#gzInstBar .gzi-row{flex:1;}#gzInstBar .gzi-sub{padding:0;background:transparent;border:0;font-size:12px;opacity:.9;order:0;margin-right:auto;}}' +
      '@media (max-width:410px){#gzInstBar .gzi-btn .gzi-long{display:none;}#gzInstBar .gzi-btn .gzi-short{display:inline;}}' +
      '@media (min-width:411px){#gzInstBar .gzi-btn .gzi-long{display:inline;}#gzInstBar .gzi-btn .gzi-short{display:none;}}' +
      '@media (max-width:350px){#gzInstBar{padding-left:8px;padding-right:8px;}#gzInstBar .gzi-ico{width:30px;height:30px;flex-basis:30px;}#gzInstBar .gzi-btn{padding:7px 10px;font-size:11.6px;}}' +
      '@keyframes gziShine{0%,62%{left:-75%;}100%{left:135%;}}' +
      '@media (prefers-reduced-motion:reduce){#gzInstBar .gzi-btn::after{animation:none;}}' +
      'textarea.gzi-copy-ta{-webkit-user-select:text !important;user-select:text !important;}' +
      '#gzInstModal{display:none;position:fixed;inset:0;z-index:9500;align-items:flex-end;justify-content:center;' +
      'padding:14px;background:rgba(2,6,23,.74);backdrop-filter:blur(7px);' +
      'font-family:"Noto Sans Bengali","Hind Siliguri",system-ui,sans-serif;}' +
      '#gzInstModal.on{display:flex;}' +
      '#gzInstModal .gzi-card{width:min(410px,100%);max-height:90vh;overflow-y:auto;background:#ffffff;color:#0f172a;' +
      'border:1px solid #e2e8f0;border-radius:22px;padding:20px 18px 18px;' +
      'box-shadow:0 24px 64px rgba(0,0,0,.5);animation:gziUp .24s ease both;}' +
      'html.gz-dark #gzInstModal .gzi-card{background:#0f172a;color:#f8fafc;border-color:#334155;}' +
      '#gzInstModal .gzi-hd{display:flex;align-items:center;gap:12px;margin-bottom:12px;}' +
      '#gzInstModal .gzi-hd img{width:44px;height:44px;border-radius:13px;box-shadow:0 6px 16px rgba(0,0,0,.22);pointer-events:none;}' +
      '#gzInstModal .gzi-hd h3{margin:0;font-size:16.5px;font-weight:800;line-height:1.3;}' +
      '#gzInstModal .gzi-hd p{margin:2px 0 0;font-size:12.5px;opacity:.78;}' +
      '#gzInstModal .gzi-steps{margin:0 0 15px;padding:12px 14px;border-radius:14px;' +
      'background:#f8fafc;border:1px solid #e2e8f0;font-size:13.2px;line-height:1.65;}' +
      'html.gz-dark #gzInstModal .gzi-steps{background:#1e293b;border-color:#334155;color:#e2e8f0;}' +
      '#gzInstModal .gzi-steps div{display:flex;gap:8px;align-items:flex-start;margin:5px 0;}' +
      '#gzInstModal .gzi-num{width:21px;height:21px;border-radius:99px;background:#1d4ed8;color:#fff;' +
      'font-size:12px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex:0 0 21px;margin-top:2px;}' +
      '#gzInstModal .gzi-acts{display:flex;flex-direction:column;gap:8px;}' +
      '#gzInstModal .gzi-act{width:100%;min-height:44px;border:0;border-radius:13px;cursor:pointer;text-decoration:none;box-sizing:border-box;' +
      'font-family:"Noto Sans Bengali","Hind Siliguri",system-ui,sans-serif;font-size:13.8px;font-weight:800;' +
      'display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:0 12px;}' +
      '#gzInstModal .gzi-primary{background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;box-shadow:0 8px 20px -6px rgba(37,99,235,.6);}' +
      '#gzInstModal .gzi-chrome-act{background:linear-gradient(180deg,#ffffff,#f1f5f9);color:#0f172a;border:1.5px solid #cbd5e1;}' +
      'html.gz-dark #gzInstModal .gzi-chrome-act{background:#f8fafc;color:#0f172a;border-color:#fbbf24;}' +
      '#gzInstModal .gzi-alt-act{background:rgba(29,78,216,.1);color:#1d4ed8;border:1px solid rgba(29,78,216,.3);}' +
      'html.gz-dark #gzInstModal .gzi-alt-act{background:rgba(96,165,250,.14);color:#93c5fd;border-color:rgba(96,165,250,.35);}' +
      '#gzInstModal .gzi-sec{background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;}' +
      'html.gz-dark #gzInstModal .gzi-sec{background:#1e293b;color:#f8fafc;border-color:#475569;}' +
      '#gzInstToast{position:fixed;bottom:24px;left:50%;transform:translate(-50%,20px);z-index:9600;' +
      'background:#0f172a;color:#fff;border:1px solid rgba(251,191,36,.45);border-radius:999px;' +
      'padding:10px 18px;font:700 13.5px/1.3 "Noto Sans Bengali","Hind Siliguri",system-ui,sans-serif;' +
      'box-shadow:0 12px 32px rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;max-width:92vw;text-align:center;}' +
      '#gzInstToast.on{opacity:1;transform:translate(-50%,0);}' +
      '@keyframes gziUp{from{transform:translateY(20px);opacity:0;}to{transform:translateY(0);opacity:1;}}';
    document.head.appendChild(st);
  }

  function setOffset(px) {
    document.documentElement.style.setProperty('--gz-inst-h', (px || 0) + 'px');
  }

  function syncHeight() {
    if (barEl && shown) setOffset(barEl.offsetHeight || 68);
    else setOffset(0);
  }

  function showToast(msg) {
    if (!document.body) return;
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.id = 'gzInstToast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function() { toastEl.classList.remove('on'); }, 3000);
  }

  function copyLink(btn) {
    var url = window.location.href;
    var ok = function() {
      if (btn) {
        var old = btn.innerHTML;
        btn.textContent = '✓ লিংক কপি হয়েছে!';
        setTimeout(function() { btn.innerHTML = old; }, 2200);
      }
      showToast('✓ লিংক কপি হয়েছে — Chrome বা যেকোনো ব্রাউজারে পেস্ট করুন');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(ok).catch(function() { fallbackCopy(url, ok); });
    } else {
      fallbackCopy(url, ok);
    }
  }

  function fallbackCopy(text, onOk) {
    var copied = false;
    try {
      var ta = document.createElement('textarea');
      ta.className = 'gzi-copy-ta';
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
      document.body.appendChild(ta);
      window.__gzAllowCopy = true;
      try {
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, text.length);
        copied = !!document.execCommand('copy');
      } finally {
        window.__gzAllowCopy = false;
      }
      document.body.removeChild(ta);
    } catch (e) {}
    if (copied && onOk) onOk();
    else showToast('উপরের অ্যাড্রেস বার থেকে লিংক কপি করুন');
  }

  /* Android WebView-এ সবচেয়ে নির্ভরযোগ্য উপায়: আসল <a href="intent://..."> ক্লিক */
  function triggerIntent(url) {
    if (!url) return;
    try {
      var a = document.createElement('a');
      a.href = url;
      a.rel = 'noopener noreferrer';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(function() { try { document.body.removeChild(a); } catch (e) {} }, 250);
    } catch (e) {
      try { window.location.href = url; } catch (x) {}
    }
  }

  /* Android-এ আগে Google Chrome-এ খোলার চেষ্টা; Chrome না থাকলে অটোমেটিক অন্য ইনস্টলযোগ্য ব্রাউজারে; তাও আটকালে গাইড শিট */
  function openExternalBrowserAndroid(mode) {
    clearRedirectTimers();
    var chromeUrl = buildChromeIntentUrl(window.location.href);
    var anyUrl = buildAnyBrowserIntentUrl(window.location.href);
    if (!chromeUrl && !anyUrl) { openGuideModal(); return; }

    if (mode === 'any') {
      triggerIntent(anyUrl);
      redirectTimers.push(setTimeout(function() {
        if (!document.hidden) openGuideModal();
      }, 1200));
      return;
    }

    /* ধাপ ১: প্রথমে সরাসরি Google Chrome-এ ওপেন */
    triggerIntent(chromeUrl);

    /* ধাপ ২: Chrome না থাকলে বা না খুললে ১.৪ সেকেন্ড পর স্বয়ংক্রিয়ভাবে ফোনের অন্য ইনস্টলযোগ্য ব্রাউজারে ওপেন */
    redirectTimers.push(setTimeout(function() {
      if (document.hidden) return;
      triggerIntent(anyUrl);
      /* ধাপ ৩: ইন-অ্যাপ ব্রাউজার সব intent ব্লক করলে ১.২ সেকেন্ড পর পরিষ্কার গাইড ও কপি বাটন */
      redirectTimers.push(setTimeout(function() {
        if (!document.hidden) openGuideModal();
      }, 1200));
    }, 1400));
  }

  /* Chrome বা Android OS ডায়ালগ খুললেই (visibilitychange / blur / pagehide) ফলব্যাক টাইমার বাতিল */
  document.addEventListener('visibilitychange', function() { if (document.hidden) clearRedirectTimers(); });
  window.addEventListener('blur', clearRedirectTimers);
  window.addEventListener('pagehide', clearRedirectTimers);

  function closeGuideModal() {
    if (modalEl && modalEl.classList.contains('on')) {
      modalEl.classList.remove('on');
      return true;
    }
    return false;
  }

  /* pwa/index.html ও pwa/admin.html-এর Android Back বাটন হ্যান্ডলারের জন্য হুক */
  window.GZ_INST_CLOSE_MODAL = closeGuideModal;

  function openGuideModal() {
    if (!document.body) return;
    if (!modalEl) {
      modalEl = document.createElement('div');
      modalEl.id = 'gzInstModal';
      modalEl.setAttribute('role', 'dialog');
      modalEl.setAttribute('aria-modal', 'true');
      modalEl.onclick = function(e) { if (e.target === modalEl) closeGuideModal(); };
      document.body.appendChild(modalEl);
    }

    var safeName = esc(cfg.name);
    var safeIcon = esc(cfg.icon);
    var safeApp = esc(env.inAppName || 'এই ব্রাউজার');
    var chromeIntent = esc(buildChromeIntentUrl(window.location.href));
    var anyIntent = esc(buildAnyBrowserIntentUrl(window.location.href));

    var title = safeName + ' অ্যাপ ইনস্টল করুন';
    var sub = 'হোম স্ক্রিনে রাখলে ১ ট্যাপে অ্যাপ খুলবে';
    var stepsHtml = '';
    var showAndroidButtons = env.isAndroid;

    if (env.isAndroid && env.inApp) {
      title = 'Chrome ব্রাউজারে ওপেন করুন';
      sub = safeApp + ' থেকে ডাউনলোড/ইনস্টল না হলে Chrome বা অন্য ব্রাউজারে খুলুন';
      stepsHtml =
        '<div><span class="gzi-num">১</span><span>নিচের <b>«Chrome ব্রাউজারে ওপেন করুন»</b> বাটনে চাপুন — Chrome না থাকলে <b>«অন্য ব্রাউজারে ওপেন করুন»</b> চাপুন।</span></div>' +
        '<div><span class="gzi-num">২</span><span>না খুললে উপরে ডানদিকের <b>⋮</b> মেনু থেকে <b>Open in Chrome</b> / <b>Open in Browser</b> চাপুন।</span></div>' +
        '<div><span class="gzi-num">৩</span><span>Chrome-এ খুললেই উপরের <b>«ইনস্টল করুন»</b> বাটনে ১ ট্যাপে অ্যাপ ইনস্টল হয়ে যাবে।</span></div>';
    } else if (env.isAndroid && !env.isChromiumInstallable) {
      title = 'সহজে ইনস্টল করতে Chrome-এ খুলুন';
      sub = 'এখান থেকে ডাউনলোড না হলে Chrome বা ইনস্টলযোগ্য ব্রাউজারে ওপেন করুন';
      stepsHtml =
        '<div><span class="gzi-num">১</span><span>নিচের <b>«Chrome ব্রাউজারে ওপেন করুন»</b> বাটনে চাপুন — Chrome না থাকলে অন্য ব্রাউজারে খুলুন।</span></div>' +
        '<div><span class="gzi-num">২</span><span>অথবা এই ব্রাউজারের মেনু (<b>⋮</b> / <b>≡</b>) থেকে <b>Install</b> / <b>Add to Home screen</b> চাপুন।</span></div>';
    } else if (env.isAndroid) {
      title = safeName + ' অ্যাপ ইনস্টল করুন';
      sub = '২ ধাপে সহজেই ইনস্টল করুন (টেলিগ্রাম/হোয়াটসঅ্যাপ থেকে খুললে আগে Chrome-এ নিন)';
      stepsHtml =
        '<div><span class="gzi-num">১</span><span>উপরে ডানদিকের <b>⋮</b> মেনুতে চাপুন → <b>«Install app»</b> বা <b>«Add to Home screen»</b> চাপুন।</span></div>' +
        '<div><span class="gzi-num">২</span><span>যদি মেনুতে <b>«Open in Chrome»</b> দেখায়, তবে নিচের বাটনে চেপে আগে Google Chrome-এ খুলুন।</span></div>';
    } else if (env.isIOS && env.inApp) {
      title = 'Safari-তে ওপেন করে ইনস্টল করুন';
      sub = safeApp + '-এর ভেতরে অ্যাপ ইনস্টল করা যায় না';
      stepsHtml =
        '<div><span class="gzi-num">১</span><span>নিচে/উপরে থাকা <b>Safari</b> বা <b>Open in Browser</b> আইকনে চাপুন (অথবা নিচ থেকে লিংক কপি করে Safari-তে খুলুন)।</span></div>' +
        '<div><span class="gzi-num">২</span><span>Safari-তে নিচের <b>Share</b> (' + SHARE_SVG + ') → <b>Add to Home Screen</b> চাপুন।</span></div>';
    } else if (env.isIOS) {
      title = 'iPhone / iPad-এ ইনস্টল করুন';
      sub = 'মাত্র ২ ধাপে হোম স্ক্রিনে অ্যাপ হিসেবে যোগ করুন';
      stepsHtml =
        '<div><span class="gzi-num">১</span><span>নিচের বারে <b>Share</b> (' + SHARE_SVG + ') আইকনে ট্যাপ করুন।</span></div>' +
        '<div><span class="gzi-num">২</span><span>নিচে স্ক্রল করে <b>«Add to Home Screen»</b> → <b>«Add»</b> চাপুন।</span></div>';
    } else {
      stepsHtml =
        '<div><span class="gzi-num">১</span><span>ব্রাউজারের উপরে ডানদিকের মেনু (<b>⋮</b>) বা অ্যাড্রেস বারের ইনস্টল আইকনে চাপুন।</span></div>' +
        '<div><span class="gzi-num">২</span><span><b>«Install app»</b> বা <b>«Add to Home screen»</b> চাপুন।</span></div>';
    }

    modalEl.innerHTML =
      '<div class="gzi-card">' +
        '<div class="gzi-hd"><img src="' + safeIcon + '" alt="" draggable="false"><div><h3>' + title + '</h3><p>' + sub + '</p></div></div>' +
        '<div class="gzi-steps">' + stepsHtml + '</div>' +
        '<div class="gzi-acts">' +
          (showAndroidButtons && chromeIntent ? '<a class="gzi-act gzi-chrome-act" id="gziGoChrome" href="' + chromeIntent + '" rel="noopener noreferrer">' + CHROME_SVG + '<span>Chrome ব্রাউজারে ওপেন করুন</span></a>' : '') +
          (showAndroidButtons && anyIntent ? '<a class="gzi-act gzi-alt-act" id="gziGoAny" href="' + anyIntent + '" rel="noopener noreferrer">' + GLOBE_SVG + '<span>Chrome না থাকলে অন্য ব্রাউজারে ওপেন করুন</span></a>' : '') +
          '<button type="button" class="gzi-act gzi-primary" id="gziCopyUrl">📋 লিংক কপি করুন</button>' +
          '<button type="button" class="gzi-act gzi-sec" id="gziCloseModal">বুঝেছি, বন্ধ করুন</button>' +
        '</div>' +
      '</div>';

    var cpBtn = modalEl.querySelector('#gziCopyUrl');
    if (cpBtn) cpBtn.onclick = function() { copyLink(cpBtn); };
    var clBtn = modalEl.querySelector('#gziCloseModal');
    if (clBtn) clBtn.onclick = closeGuideModal;

    modalEl.classList.add('on');
  }

  function updateBarContent() {
    if (!barEl) return;
    var subEl = barEl.querySelector('.gzi-sub');
    var btnEl = barEl.querySelector('.gzi-btn');
    if (!btnEl || !subEl) return;

    if (deferredPrompt) {
      subEl.textContent = '১-ট্যাপে ফোনে ইনস্টল করুন — দ্রুত ও স্মুথ অভিজ্ঞতা';
      btnEl.className = 'gzi-btn';
      btnEl.innerHTML = INSTALL_SVG + '<span>ইনস্টল করুন</span>';
    } else if (env.needsChromeRedirect) {
      subEl.textContent = 'এখান থেকে ইনস্টল না হলে Chrome ব্রাউজারে ওপেন করুন';
      btnEl.className = 'gzi-btn gzi-chrome';
      btnEl.innerHTML = CHROME_SVG + '<span class="gzi-long">Chrome ব্রাউজারে ওপেন করুন</span><span class="gzi-short">Chrome-এ ওপেন</span>';
    } else if (env.isIOS) {
      subEl.textContent = cfg.sub || 'হোম স্ক্রিনে অ্যাপ হিসেবে যোগ করুন';
      btnEl.className = 'gzi-btn';
      btnEl.innerHTML = INSTALL_SVG + '<span>ইনস্টল করুন</span>';
    } else {
      subEl.textContent = cfg.sub || 'অ্যাপ হিসেবে ইনস্টল করুন';
      btnEl.className = 'gzi-btn';
      btnEl.innerHTML = INSTALL_SVG + '<span>ইনস্টল করুন</span>';
    }
    syncHeight();
  }

  function hideBar(rememberDays) {
    shown = false;
    clearRedirectTimers();
    if (barEl) barEl.classList.remove('on');
    setOffset(0);
    if (rememberDays) {
      try { localStorage.setItem(HIDE_KEY, String(Date.now() + rememberDays * 86400000)); } catch (e) {}
    }
  }

  function onPrimaryClick() {
    if (deferredPrompt) {
      var dp = deferredPrompt;
      deferredPrompt = null;
      try {
        dp.prompt();
        if (dp.userChoice && dp.userChoice.then) {
          dp.userChoice.then(function(choice) {
            if (choice && choice.outcome === 'accepted') {
              try { localStorage.setItem(DONE_KEY, '1'); } catch (e) {}
              hideBar(0);
              showToast('✅ অ্যাপ ইনস্টল শুরু হয়েছে!');
            } else {
              updateBarContent();
            }
          }).catch(function() { updateBarContent(); });
        }
      } catch (e) {
        openGuideModal();
      }
      return;
    }

    if (env.needsChromeRedirect) {
      openExternalBrowserAndroid('chrome');
      return;
    }

    openGuideModal();
  }

  function mountBar() {
    if (isStandaloneMode() || !document.body || navigator.onLine === false) return;
    if (!barEl) {
      injectStyles();
      barEl = document.createElement('div');
      barEl.id = 'gzInstBar';
      barEl.setAttribute('role', 'region');
      barEl.setAttribute('aria-label', 'অ্যাপ ইনস্টল বার');
      barEl.innerHTML =
        '<div class="gzi-row">' +
          '<img class="gzi-ico" src="' + esc(cfg.icon) + '" alt="" draggable="false">' +
          '<div class="gzi-meta"><div class="gzi-ttl"><span>' + esc(cfg.name) + '</span><span class="gzi-bdg">অ্যাপ</span></div></div>' +
          '<button type="button" class="gzi-btn"></button>' +
          '<button type="button" class="gzi-x" aria-label="বন্ধ করুন" title="বন্ধ করুন">✕</button>' +
        '</div>' +
        '<div class="gzi-sub"></div>';

      barEl.querySelector('.gzi-btn').onclick = onPrimaryClick;
      barEl.querySelector('.gzi-x').onclick = function() { hideBar(HIDE_DAYS); };
      document.body.appendChild(barEl);

      window.addEventListener('resize', syncHeight, { passive: true });
      window.addEventListener('orientationchange', function() { setTimeout(syncHeight, 120); }, { passive: true });
      if (typeof ResizeObserver !== 'undefined') {
        try { new ResizeObserver(syncHeight).observe(barEl); } catch (e) {}
      }
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(syncHeight).catch(function() {});
      }
      window.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalEl && modalEl.classList.contains('on')) closeGuideModal();
      });
    }
    shown = true;
    updateBarContent();
    requestAnimationFrame(function() {
      if (barEl && shown) {
        barEl.classList.add('on');
        syncHeight();
      }
    });
  }

  /* অফলাইনে থাকলে বার লুকানো; অনলাইনে ফিরলে আবার দেখানো */
  window.addEventListener('offline', function() { if (shown) hideBar(0); });
  window.addEventListener('online', function() { if (!shown) start(); });

  /* Chromium (Chrome / Edge / Brave / Opera / Samsung): ১-ক্লিক নেটিভ ইনস্টল ইভেন্ট */
  window.addEventListener('beforeinstallprompt', function(e) {
    e.preventDefault();
    deferredPrompt = e;
    try { localStorage.removeItem(DONE_KEY); } catch (x) {}
    if (!isStandaloneMode() && !isDismissed() && document.body && navigator.onLine !== false) {
      if (!shown) mountBar();
      else updateBarContent();
    }
  });

  /* ইনস্টল সম্পন্ন হলেই বার চিরতরে লুকিয়ে যাবে */
  window.addEventListener('appinstalled', function() {
    deferredPrompt = null;
    try { localStorage.setItem(DONE_KEY, '1'); } catch (e) {}
    hideBar(0);
    closeGuideModal();
    showToast('✅ ' + cfg.name + ' সফলভাবে ইনস্টল হয়েছে!');
  });

  /* ডিসপ্লে-মোড standalone হলে সাথে সাথে লুকানো */
  try {
    if (window.matchMedia) {
      var mql = window.matchMedia('(display-mode: standalone)');
      var onMode = function(ev) { if (ev.matches) hideBar(0); };
      if (mql.addEventListener) mql.addEventListener('change', onMode);
      else if (mql.addListener) mql.addListener(onMode);
    }
  } catch (e) {}

  /* ইতিমধ্যেই ইনস্টল করা থাকলে (getInstalledRelatedApps সাপোর্ট করলে) লুকানো */
  function start() {
    if (isStandaloneMode() || isDismissed() || navigator.onLine === false) return;
    if (isMarkedInstalled() && !deferredPrompt) return;
    if (navigator.getInstalledRelatedApps && !deferredPrompt) {
      navigator.getInstalledRelatedApps().then(function(apps) {
        if (apps && apps.length > 0 && !deferredPrompt) {
          try { localStorage.setItem(DONE_KEY, '1'); } catch (e) {}
          return;
        }
        mountBar();
      }).catch(function() { mountBar(); });
    } else {
      mountBar();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})(typeof window !== 'undefined' ? window : global);
