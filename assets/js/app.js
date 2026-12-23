/* ==========================================================================
   Ajay Pujari — Portfolio interactions
   No dependencies. Progressive enhancement: every section is readable and
   every link works if JavaScript is unavailable.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (selector, scope) { return (scope || document).querySelector(selector); };
  var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); };

  /* ---------- Loader -------------------------------------------------- */
  var loader = $('#loader');
  if (loader) {
    window.setTimeout(function () {
      if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
    }, 1500);
  }

  /* ---------- Theme --------------------------------------------------- */
  var themeToggle = $('#themeToggle');
  var themeMeta = $('meta[name="theme-color"]');

  function applyTheme(theme, announce) {
    var isLight = theme === 'light';
    root.dataset.theme = isLight ? 'light' : 'dark';
    if (themeMeta) themeMeta.setAttribute('content', isLight ? '#f3f0e7' : '#07090c');
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
      themeToggle.setAttribute('title', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    }
    if (announce) showToast(isLight ? 'Light theme on' : 'Dark theme on');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('ap-theme', next); } catch (e) {}
      applyTheme(next, true);
    });
  }
  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark', false);

  /* ---------- Toast --------------------------------------------------- */
  var toast = $('#toast');
  var toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('is-visible'); }, 2400);
  }

  /* ---------- Dynamic year -------------------------------------------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Sticky header, progress, active nav, back-to-top -------- */
  var header = $('#siteHeader');
  var progressBar = $('#scrollProgress');
  var toTop = $('#toTop');
  var navLinks = $$('.nav-link[data-nav]');
  var mobileLinks = $$('.mobile-link');
  var sectionIds = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute('data-nav');
    if (id && sectionIds.indexOf(id) === -1) sectionIds.push(id);
  });

  function updateOnScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    var doc = document.documentElement;
    var max = Math.max(1, doc.scrollHeight - window.innerHeight);
    var ratio = Math.min(1, Math.max(0, y / max));

    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (progressBar) progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    if (toTop) toTop.classList.toggle('is-visible', y > 620);

    var headerH = header ? header.offsetHeight : 76;
    var marker = y + headerH + window.innerHeight * 0.3;
    var current = sectionIds[0] || 'home';
    sectionIds.forEach(function (id) {
      var section = document.getElementById(id);
      if (section && section.offsetTop <= marker) current = id;
    });
    if (window.innerHeight + y >= doc.scrollHeight - 4) current = sectionIds[sectionIds.length - 1] || current;

    navLinks.forEach(function (link) {
      var active = link.getAttribute('data-nav') === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    });
    mobileLinks.forEach(function (link) {
      var target = (link.getAttribute('href') || '').replace('#', '');
      var active = target === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    });
  }

  var scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      scrollTicking = false;
      updateOnScroll();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', onScroll);
  updateOnScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Mobile menu --------------------------------------------- */
  var menuToggle = $('#menuToggle');
  var mobileMenu = $('#mobileMenu');
  var menuCloseTimer;

  function openMenu() {
    if (!menuToggle || !mobileMenu) return;
    window.clearTimeout(menuCloseTimer);
    mobileMenu.hidden = false;
    document.body.classList.add('no-scroll');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { mobileMenu.classList.add('is-open'); });
    });
    var first = $('.mobile-link', mobileMenu);
    if (first) first.focus({ preventScroll: true });
  }

  function closeMenu(restoreFocus) {
    if (!menuToggle || !mobileMenu || mobileMenu.hidden) return;
    mobileMenu.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    var delay = reduceMotion.matches ? 0 : 280;
    window.clearTimeout(menuCloseTimer);
    menuCloseTimer = window.setTimeout(function () { mobileMenu.hidden = true; }, delay);
    if (restoreFocus) menuToggle.focus({ preventScroll: true });
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      if (menuToggle.getAttribute('aria-expanded') === 'true') closeMenu(true); else openMenu();
    });
    $$('a', mobileMenu).forEach(function (link) {
      link.addEventListener('click', function () { closeMenu(false); });
    });
    document.addEventListener('keydown', function (event) {
      if (mobileMenu.hidden) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== 'Tab') return;
      var focusable = [menuToggle].concat($$('a', mobileMenu));
      var index = focusable.indexOf(document.activeElement);
      if (event.shiftKey) {
        if (index <= 0) { event.preventDefault(); focusable[focusable.length - 1].focus(); }
      } else if (index === focusable.length - 1) {
        event.preventDefault(); focusable[0].focus();
      } else if (index === -1) {
        event.preventDefault(); focusable[0].focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1180 && menuToggle.getAttribute('aria-expanded') === 'true') closeMenu(false);
    });
  }

  /* ---------- Reveal on scroll ---------------------------------------- */
  var revealEls = $$('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px 0px 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Pointer glow on cards ----------------------------------- */
  if (!reduceMotion.matches && window.matchMedia('(hover: hover)').matches) {
    $$('.card-spot').forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (event.clientY - rect.top) + 'px');
      }, { passive: true });
    });
  }

  /* ---------- Project filters ----------------------------------------- */
  var filterBtns = $$('.filter-btn');
  var projectItems = $$('.project-item');
  var filterStatus = $('#filterStatus');
  var projectsEmpty = $('#projectsEmpty');
  var filterLabels = { all: 'All', ml: 'AI & ML', fullstack: 'Full-stack', automation: 'Automation' };
  var moreHead = $('.more-head');
  var miniItems = $$('.mini-card');

  filterBtns.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter') || 'all';
      filterBtns.forEach(function (btn) {
        var active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      var shown = 0;
      var moreShown = 0;
      projectItems.forEach(function (item) {
        var tags = (item.getAttribute('data-tags') || '').split(/\s+/);
        var match = filter === 'all' || tags.indexOf(filter) !== -1;
        item.classList.toggle('is-filtered-out', !match);
        if (match) shown += 1;
      });
      miniItems.forEach(function (item) {
        if (!item.classList.contains('is-filtered-out')) moreShown += 1;
      });
      if (moreHead) moreHead.hidden = moreShown === 0;
      if (projectsEmpty) projectsEmpty.hidden = shown !== 0;
      if (filterStatus) {
        filterStatus.textContent = 'Showing ' + shown + ' of ' + projectItems.length + ' projects' + (filter === 'all' ? '.' : ' in ' + filterLabels[filter] + '.');
      }
    });
  });

  /* ---------- Project details dialog ---------------------------------- */
  var dialog = $('#projectModal');
  var modalContent = $('#modalContent');
  var lastTrigger = null;

  function closeDialog() {
    if (dialog && dialog.open) dialog.close();
  }

  if (dialog && modalContent && typeof dialog.showModal === 'function') {
    document.addEventListener('click', function (event) {
      var trigger = event.target.closest ? event.target.closest('[data-project-trigger]') : null;
      if (!trigger) return;
      var item = trigger.closest('.project-item');
      var template = item ? item.querySelector('template') : null;
      if (!template) return;
      lastTrigger = trigger;
      modalContent.innerHTML = '';
      modalContent.appendChild(template.content.cloneNode(true));
      var heading = $('.modal-title', modalContent);
      if (heading) heading.id = 'modalTitle';
      document.body.classList.add('no-scroll');
      dialog.showModal();
      dialog.scrollTop = 0;
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog || (event.target.closest && event.target.closest('[data-modal-close]'))) {
        closeDialog();
      }
    });

    dialog.addEventListener('close', function () {
      document.body.classList.remove('no-scroll');
      modalContent.innerHTML = '';
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
      lastTrigger = null;
    });
  }

  /* ---------- Copy email ---------------------------------------------- */
  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  $$('[data-copy]').forEach(function (button) {
    var label = $('span', button);
    var original = label ? label.textContent : 'Copy';
    var resetTimer;
    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy') || '';
      copyText(text).then(function (ok) {
        if (ok) {
          button.classList.add('is-copied');
          button.setAttribute('aria-label', 'Email copied to clipboard');
          if (label) label.textContent = 'Copied';
          showToast('Email copied to clipboard');
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(function () {
            button.classList.remove('is-copied');
            button.setAttribute('aria-label', 'Copy email address');
            if (label) label.textContent = original;
          }, 2200);
        } else {
          showToast('Copy failed — email is ' + text);
        }
      });
    });
  });

  /* ---------- Contact form (validates, then opens mailto) ------------- */
  var form = $('#contactForm');
  if (form) {
    var nameInput = $('#cfName');
    var emailInput = $('#cfEmail');
    var topicInput = $('#cfTopic');
    var messageInput = $('#cfMessage');
    var statusEl = $('#formStatus');
    var countEl = $('#cfCount');
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    var rules = [
      { input: nameInput, error: $('#cfNameError'), test: function (v) { return v.trim().length >= 2; } },
      { input: emailInput, error: $('#cfEmailError'), test: function (v) { return emailPattern.test(v.trim()); } },
      { input: messageInput, error: $('#cfMessageError'), test: function (v) { return v.trim().length >= 10 && v.length <= 2000; } }
    ];

    function validateRule(rule) {
      var ok = rule.test(rule.input.value);
      var field = rule.input.closest('.field');
      if (field) field.classList.toggle('has-error', !ok);
      if (rule.error) rule.error.hidden = ok;
      if (ok) rule.input.removeAttribute('aria-invalid'); else rule.input.setAttribute('aria-invalid', 'true');
      return ok;
    }

    function updateCount() {
      if (!countEl || !messageInput) return;
      var length = messageInput.value.length;
      countEl.textContent = length + ' / 2000';
      countEl.classList.toggle('is-near', length > 1850);
    }

    rules.forEach(function (rule) {
      rule.input.addEventListener('input', function () {
        if (rule.input.closest('.field').classList.contains('has-error')) validateRule(rule);
      });
      rule.input.addEventListener('blur', function () {
        if (rule.input.value.trim() !== '') validateRule(rule);
      });
    });
    if (messageInput) {
      messageInput.addEventListener('input', updateCount);
      updateCount();
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      statusEl.classList.remove('is-error');
      statusEl.textContent = '';
      var firstInvalid = null;
      rules.forEach(function (rule) {
        var ok = validateRule(rule);
        if (!ok && !firstInvalid) firstInvalid = rule.input;
      });
      if (firstInvalid) {
        statusEl.classList.add('is-error');
        statusEl.textContent = 'Please check the highlighted fields and try again.';
        firstInvalid.focus();
        return;
      }

      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      var topic = topicInput ? topicInput.value : '';
      var message = messageInput.value.trim();
      var subject = (topic ? '[Portfolio] ' + topic : 'Hello from ' + name);
      var body = 'Hi Ajay,\n\n' + message + '\n\n— ' + name + '\n' + email;
      var mailto = 'mailto:ajaypujari170@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

      statusEl.textContent = 'Opening your email app with the message ready to send. If nothing happens, email ajaypujari170@gmail.com directly.';
      window.location.href = mailto;
    });
  }
})();
