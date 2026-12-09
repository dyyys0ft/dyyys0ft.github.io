(function () {
  'use strict';

  var root = document.documentElement;
  var STORAGE_KEY = 'dyyys0ft.lang';
  var langSwitch = document.getElementById('langSwitch');
  var releaseDate = null;

  function currentLang() {
    return root.getAttribute('data-lang') === 'en' ? 'en' : 'es';
  }

  function formatDate(iso, lang) {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-EC', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch (error) {
      return '';
    }
  }

  function setLabel(el, value) {
    var node = null;
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) {
        node = n;
        break;
      }
    }
    if (node) {
      node.nodeValue = value;
    } else {
      el.textContent = value;
    }
  }

  function applyLanguage(lang) {
    lang = lang === 'en' ? 'en' : 'es';
    root.lang = lang;
    root.setAttribute('data-lang', lang);

    var nodes = document.querySelectorAll('[data-es][data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var value = el.getAttribute('data-' + lang);
      if (value === null) continue;
      var attr = el.getAttribute('data-attr');
      if (attr) {
        el.setAttribute(attr, value);
      } else {
        setLabel(el, value);
      }
    }

    if (langSwitch) {
      var current = langSwitch.querySelector('.lang-current');
      if (current) current.textContent = lang === 'es' ? 'EN' : 'ES';
      var label = lang === 'es' ? 'Switch to English' : 'Cambiar a español';
      langSwitch.setAttribute('aria-label', label);
      langSwitch.setAttribute('title', label);
    }

    var dateNode = document.getElementById('recrecDate');
    if (dateNode && releaseDate) {
      dateNode.textContent = formatDate(releaseDate, lang);
    }

    if (shotDialog && shotDialog.open) {
      paintShot();
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* private mode: keep the language for this visit only */
    }

    try {
      var url = new URL(window.location.href);
      if (lang === 'es') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', 'en');
      }
      window.history.replaceState(null, '', url);
    } catch (error) {
      /* older browser: the language still applies for this visit */
    }
  }

  var saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    saved = null;
  }

  try {
    var requested = new URLSearchParams(window.location.search).get('lang');
    if (requested === 'en' || requested === 'es') saved = requested;
  } catch (error) {
    /* ignore malformed URLs */
  }

  applyLanguage(saved === 'en' ? 'en' : 'es');

  if (langSwitch) {
    langSwitch.addEventListener('click', function () {
      applyLanguage(currentLang() === 'es' ? 'en' : 'es');
    });
  }

  var yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------- lightbox */

  var shotButtons = Array.prototype.slice.call(document.querySelectorAll('[data-shot]'));
  var shotDialog = document.getElementById('shotDialog');
  var shotImage = document.getElementById('shotDialogImage');
  var shotTitle = document.getElementById('shotDialogTitle');
  var shotCaption = document.getElementById('shotDialogCaption');
  var shotCount = document.getElementById('shotCount');
  var shotIndex = -1;
  var lastTrigger = null;

  function shotCaptionFor(button, lang) {
    return button.getAttribute('data-shot-caption-' + lang) ||
      button.getAttribute('data-shot-caption-es') || '';
  }

  function paintShot() {
    if (shotIndex < 0 || !shotButtons[shotIndex]) return;
    var button = shotButtons[shotIndex];
    var lang = currentLang();
    var src = button.getAttribute('data-shot');
    var image = button.querySelector('img');
    var alt = image ? image.getAttribute('alt') : '';

    shotImage.src = src;
    shotImage.alt = alt;
    if (shotTitle) {
      shotTitle.textContent = button.getAttribute('data-shot-title-' + lang) ||
        button.getAttribute('data-shot-title') || '';
    }
    if (shotCaption) shotCaption.textContent = shotCaptionFor(button, lang);
    if (shotCount) shotCount.textContent = (shotIndex + 1) + ' / ' + shotButtons.length;
  }

  function openShot(button) {
    if (!shotDialog || !shotDialog.showModal) return;
    lastTrigger = button;
    shotIndex = shotButtons.indexOf(button);
    if (shotIndex < 0) return;
    paintShot();
    shotDialog.showModal();
    document.body.classList.add('dialog-open');
  }

  function closeShot() {
    if (!shotDialog) return;
    shotDialog.close();
  }

  function stepShot(delta) {
    if (!shotButtons.length) return;
    shotIndex = (shotIndex + delta + shotButtons.length) % shotButtons.length;
    paintShot();
  }

  for (var s = 0; s < shotButtons.length; s++) {
    shotButtons[s].addEventListener('click', function (event) {
      event.preventDefault();
      openShot(this);
    });
  }

  if (shotDialog) {
    var closeBtn = document.getElementById('shotClose');
    var prevBtn = document.getElementById('shotPrev');
    var nextBtn = document.getElementById('shotNext');

    if (closeBtn) closeBtn.addEventListener('click', closeShot);
    if (prevBtn) prevBtn.addEventListener('click', function () { stepShot(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepShot(1); });

    shotDialog.addEventListener('click', function (event) {
      if (event.target === shotDialog) closeShot();
    });

    shotDialog.addEventListener('close', function () {
      document.body.classList.remove('dialog-open');
      shotImage.src = '';
      if (lastTrigger) lastTrigger.focus();
    });

    shotDialog.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { event.preventDefault(); stepShot(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); stepShot(1); }
    });
  }

  /* --------------------------------------------------------- RECREC release */

  var download = document.getElementById('downloadRecrec');
  var versionNode = document.getElementById('recrecVersion');
  var sizeNode = document.getElementById('recrecSize');

  if (download) {
    fetch('https://api.github.com/repos/dyyys0ft/RECREC/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (release) {
        var assets = release.assets || [];
        var asset = null;
        var i;

        for (i = 0; i < assets.length; i++) {
          if (/^recrec-setup-.*\.exe$/i.test(assets[i].name)) {
            asset = assets[i];
            break;
          }
        }
        if (!asset) {
          for (i = 0; i < assets.length; i++) {
            if (/\.exe$/i.test(assets[i].name)) {
              asset = assets[i];
              break;
            }
          }
        }

        if (asset) {
          download.href = asset.browser_download_url;
          if (sizeNode) sizeNode.textContent = (asset.size / 1048576).toFixed(1) + ' MB';
        }

        if (versionNode && release.tag_name) {
          versionNode.textContent = release.tag_name.replace(/^v/, '');
        }

        if (release.published_at) {
          releaseDate = release.published_at;
          var dateNode = document.getElementById('recrecDate');
          if (dateNode) {
            dateNode.textContent = formatDate(releaseDate, currentLang());
          }
        }
      })
      .catch(function () {
        /* offline or rate limited: the releases page link keeps working */
      });
  }
}());
