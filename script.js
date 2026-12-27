/* ============================================================
   RankMate AI — educational demo (fictional product)
   Vanilla JavaScript. No frameworks, no storage, no network.
   Everything the user types stays in this tab's memory only
   and is cleared the moment the wizard is closed.
   ============================================================ */
(function () {
  'use strict';

  // Flag JS availability (progressive enhancement for reveal animations)
  document.documentElement.classList.add('js');

  /* ---------- mobile navigation ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('siteNav');

  function closeNav() {
    nav.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }

  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  nav.addEventListener('click', function (e) {
    var t = e.target;
    if (t.tagName === 'A' || t.tagName === 'BUTTON') closeNav();
  });

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- plan data (fictional) ---------- */
  var PLANS = {
    economy: {
      key: 'economy',
      name: 'Economy',
      price: 'Setup $7.99 + $4.99 / month',
      due: '$7.99 due today (setup fee)',
      perks: [
        'Complete site analysis',
        'Advanced site analytics',
        'Competitor checking',
        'Keyword suggestions',
        'Monthly reports'
      ]
    },
    professional: {
      key: 'professional',
      name: 'Professional',
      price: 'Setup $11.99 + $2.99 / month',
      due: '$11.99 due today (setup fee)',
      perks: [
        'Everything in the Economy plan',
        'Unlimited keyword research',
        'Weekly automated audits',
        'AI content writer — 50 articles / month',
        'Rank tracking for 500 keywords',
        'Priority support'
      ]
    },
    business: {
      key: 'business',
      name: 'Business',
      price: 'Setup $299.99 + $49.99 / month',
      due: '$299.99 due today (setup fee)',
      perks: [
        'Everything in the Professional plan',
        'Multi-site management',
        'Dedicated success manager',
        'Custom branded reports',
        'SLA and special support'
      ]
    }
  };

  /* ---------- wizard elements ---------- */
  var overlay = document.getElementById('overlay');
  var modal = document.getElementById('modal');
  var steps = overlay.querySelectorAll('.wstep');
  var dots = overlay.querySelectorAll('.steps3 .s');
  var payErr = document.getElementById('payErr');
  var eduHint = document.getElementById('eduHint');
  var toastEl = document.getElementById('toast');

  var currentPlan = null;
  var attempts = 0;
  var lastFocus = null;
  var toastTimer = null;

  var FIELD_IDS = ['fEmail', 'fDomain', 'fName', 'fCard', 'fExp', 'fCvc'];

  /* ---------- helpers ---------- */
  function clearFields() {
    FIELD_IDS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = '';
    });
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 3800);
  }

  function showStep(n) {
    steps.forEach(function (s) {
      s.hidden = Number(s.getAttribute('data-step')) !== n;
    });
    dots.forEach(function (d, i) {
      d.classList.toggle('active', i === n - 1);
      d.classList.toggle('done', i < n - 1);
    });
    modal.scrollTop = 0;
    var focusTarget = overlay.querySelector('.wstep[data-step="' + n + '"] .btn-primary');
    if (focusTarget) focusTarget.focus();
  }

  /* ---------- open / close wizard ---------- */
  function renderPlan() {
    document.getElementById('planName').textContent = currentPlan.name;
    document.getElementById('planPriceLine').textContent = currentPlan.price;
    document.getElementById('dueLine').textContent = currentPlan.due;

    var ul = document.getElementById('planPerks');
    ul.innerHTML = '';
    currentPlan.perks.forEach(function (p) {
      var li = document.createElement('li');
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'ic');
      var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', '#i-check');
      svg.appendChild(use);
      li.appendChild(svg);
      li.appendChild(document.createTextNode(p));
      ul.appendChild(li);
    });

    var sw = document.getElementById('planSwitch');
    if (sw) sw.value = currentPlan.key;
  }

  function openWizard(planKey) {
    currentPlan = PLANS[planKey] || PLANS.economy;
    lastFocus = document.activeElement;

    renderPlan();

    // reset all demo state — memory only, nothing persisted
    attempts = 0;
    clearFields();
    payErr.hidden = true;
    eduHint.hidden = true;

    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    showStep(1);
  }

  function closeWizard() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // clear everything the user typed — nothing is stored or sent
    clearFields();
    attempts = 0;
    payErr.hidden = true;
    eduHint.hidden = true;
    showStep(1);

    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    showToast('Your information has been cleared — nothing was saved or sent.');
  }

  /* ---------- plan switcher inside the wizard ---------- */
  var planSwitch = document.getElementById('planSwitch');
  planSwitch.addEventListener('change', function () {
    currentPlan = PLANS[planSwitch.value] || PLANS.economy;
    renderPlan();
  });

  document.querySelectorAll('[data-plan]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openWizard(btn.getAttribute('data-plan'));
    });
  });

  overlay.querySelectorAll('[data-close]').forEach(function (btn) {
    btn.addEventListener('click', closeWizard);
  });
  document.getElementById('wizClose').addEventListener('click', closeWizard);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeWizard();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeWizard();
  });

  /* ---------- pricing plan switcher ---------- */
  var ptabs = document.querySelectorAll('.ptab');
  var pcards = document.querySelectorAll('[data-plan-card]');

  function showPlanCard(key) {
    ptabs.forEach(function (t) {
      var on = t.getAttribute('data-plantab') === key;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    pcards.forEach(function (card) {
      card.classList.remove('on');
      if (card.getAttribute('data-plan-card') === key) {
        // re-trigger the entrance animation
        void card.offsetWidth;
        card.classList.add('on');
      }
    });
  }

  ptabs.forEach(function (t) {
    t.addEventListener('click', function () {
      showPlanCard(t.getAttribute('data-plantab'));
    });
  });

  /* ---------- wizard navigation ---------- */
  document.getElementById('toStep2').addEventListener('click', function () { showStep(2); });
  document.getElementById('toStep3').addEventListener('click', function () { showStep(3); });
  document.getElementById('back1').addEventListener('click', function () { showStep(1); });
  document.getElementById('back2').addEventListener('click', function () { showStep(2); });

  /* ---------- input niceties (formatting only, in memory) ---------- */
  document.getElementById('fCard').addEventListener('input', function () {
    var v = this.value.replace(/\D/g, '').slice(0, 16);
    this.value = v.replace(/(\d{4})(?=\d)/g, '$1 ');
  });
  document.getElementById('fExp').addEventListener('input', function () {
    var v = this.value.replace(/\D/g, '').slice(0, 4);
    this.value = v.length > 2 ? v.slice(0, 2) + '/' + v.slice(2) : v;
  });

  /* ---------- the "always wrong" confirm (the core lesson) ----------
     No matter what the user enters — even the suggested test card —
     the same vague error is shown, never naming the faulty field.
     There is no next step: the user stays on this step, no data is
     saved, nothing is sent anywhere.                                */
  document.getElementById('payBtn').addEventListener('click', function () {
    attempts++;
    payErr.hidden = false;
    if (attempts >= 3) eduHint.hidden = false;
    modal.classList.remove('shake');
    void modal.offsetWidth; // restart animation
    modal.classList.add('shake');
  });
})();
