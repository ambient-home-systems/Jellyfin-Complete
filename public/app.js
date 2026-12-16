// Small progressive enhancements (ADR-046). Every page works without this file: tabs are plain links, the Inbox's
// checkboxes still submit, and forms save the same way. With it, tabs switch without losing what you typed, and
// "select all" boxes appear.
(function () {
  'use strict';

  // Things that only make sense with scripting on, and the plain text they replace.
  function reveal(root) {
    root.querySelectorAll('.js-only[hidden]').forEach(function (el) { el.hidden = false; });
    root.querySelectorAll('.no-js').forEach(function (el) { el.hidden = true; });
  }

  // A missing title with no poster on TMDb keeps its empty frame rather than a broken-picture mark.
  // The same for a title in a collection: its name is underneath, so the picture just goes.
  function dropBroken(img) { if (img.closest && img.closest('.miss-thumb, .poster.type')) img.remove(); }
  document.addEventListener('error', function (e) { if (e.target && e.target.tagName === 'IMG') dropBroken(e.target); }, true);
  document.querySelectorAll('.miss-thumb img, .poster.type img').forEach(function (img) { if (img.complete && !img.naturalWidth) img.remove(); });

  // Tabs: show one panel, keep the others (and their form fields) on the page.
  function showTab(nav, name) {
    var known = false;
    nav.querySelectorAll('a[data-tab]').forEach(function (a) {
      var on = a.getAttribute('data-tab') === name;
      if (on) { a.setAttribute('aria-current', 'page'); known = true; } else a.removeAttribute('aria-current');
    });
    if (!known) return;
    document.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== name; });
    document.querySelectorAll('[data-tab-field]').forEach(function (f) { f.value = name; });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-tabs] a[data-tab]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    showTab(a.closest('[data-tabs]'), a.getAttribute('data-tab'));
    history.replaceState(null, '', a.getAttribute('href'));
  });

  // A field that fails its check on a hidden tab can't be focused: open its tab first.
  document.addEventListener('invalid', function (e) {
    var panel = e.target.closest && e.target.closest('[data-panel]');
    var nav = document.querySelector('[data-tabs]');
    if (panel && panel.hidden && nav) showTab(nav, panel.getAttribute('data-panel'));
  }, true);

  // "Unsaved changes" beside Save, and a warning before leaving with edits.
  var dirty = false;
  document.addEventListener('input', function (e) {
    var form = e.target.form || (e.target.closest && e.target.closest('form'));
    if (!form || !form.hasAttribute('data-dirty')) return;
    var flag = document.querySelector(form.getAttribute('data-dirty'));
    if (flag) flag.hidden = false;
    dirty = true;
  });
  document.addEventListener('submit', function () { dirty = false; });
  window.addEventListener('beforeunload', function (e) { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  // Select all, and select one collection's changes.
  function boxes(name, group) {
    return Array.prototype.filter.call(document.querySelectorAll('input[type="checkbox"][name="' + name + '"]'), function (b) {
      return !group || b.getAttribute('data-group') === group;
    });
  }
  function syncChecks() {
    document.querySelectorAll('[data-check-all]').forEach(function (all) {
      var list = boxes(all.getAttribute('data-check-all'));
      var on = list.filter(function (b) { return b.checked; }).length;
      all.checked = list.length > 0 && on === list.length;
      all.indeterminate = on > 0 && on < list.length;
    });
    // The Inbox's bar of actions posts yellow only while something is ticked, and says how many.
    document.querySelectorAll('.bulk').forEach(function (bar) {
      var n = boxes('ids').filter(function (b) { return b.checked; }).length;
      bar.classList.toggle('idle', n === 0);
      var count = bar.querySelector('.bulk-n');
      if (count) count.textContent = n ? n + ' ticked' : '';
    });
    document.querySelectorAll('[data-check-group]').forEach(function (g) {
      var list = boxes('ids', g.getAttribute('data-check-group'));
      var on = list.filter(function (b) { return b.checked; }).length;
      g.checked = list.length > 0 && on === list.length;
      g.indeterminate = on > 0 && on < list.length;
    });
  }
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || t.type !== 'checkbox') return;
    if (t.hasAttribute('data-check-all')) boxes(t.getAttribute('data-check-all')).forEach(function (b) { b.checked = t.checked; });
    else if (t.hasAttribute('data-check-group')) boxes('ids', t.getAttribute('data-check-group')).forEach(function (b) { b.checked = t.checked; });
    else if (t.name !== 'ids') return;
    syncChecks();
  });

  // The jump box (ADR-051): Ctrl+K, ⌘K or "/" opens it; type part of a page's or collection's name; Enter goes there.
  var palette = document.getElementById('palette');
  var entries = null, shown = [], at = 0;
  function mac() { return /Mac|iPhone|iPad/.test(navigator.platform || ''); }
  function draw() {
    var q = palette.querySelector('input').value.trim().toLowerCase();
    var words = q.split(/\s+/).filter(Boolean);
    shown = (entries || []).filter(function (e) {
      var hay = (e.label + ' ' + e.hint).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    });
    // A name that starts with what was typed comes before one that only contains it.
    if (q) shown.sort(function (x, y) { return (x.label.toLowerCase().indexOf(q) === 0 ? 0 : 1) - (y.label.toLowerCase().indexOf(q) === 0 ? 0 : 1); });
    shown = shown.slice(0, 50);
    if (at >= shown.length) at = Math.max(0, shown.length - 1);
    var list = palette.querySelector('ul');
    list.textContent = '';
    shown.forEach(function (e, i) {
      var li = document.createElement('li'), a = document.createElement('a'), hint = document.createElement('span');
      li.setAttribute('role', 'presentation');
      a.href = e.href; a.id = 'palette-' + i; a.setAttribute('role', 'option'); a.tabIndex = -1;
      a.setAttribute('aria-selected', i === at ? 'true' : 'false');
      a.textContent = e.label; hint.textContent = e.hint; a.appendChild(hint);
      li.appendChild(a); list.appendChild(li);
    });
    palette.querySelector('.palette-empty').hidden = !entries || shown.length > 0;
    palette.querySelector('input').setAttribute('aria-activedescendant', shown.length ? 'palette-' + at : '');
    var cur = list.querySelector('[aria-selected="true"]');
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
  }
  function openPalette() {
    if (!palette || palette.open || !palette.showModal) return;
    palette.querySelector('input').value = ''; at = 0;
    palette.showModal(); draw();
    if (!entries) fetch('/palette.json', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.json() : []; }).then(function (list) { entries = list; draw(); }).catch(function () { entries = []; draw(); });
  }
  if (palette) {
    document.querySelectorAll('.jump-open kbd').forEach(function (k) { k.textContent = mac() ? '⌘K' : 'Ctrl K'; });
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-palette-open]')) openPalette();
      else if (e.target === palette) palette.close(); // a click on the dimmed page behind it
    });
    document.addEventListener('keydown', function (e) {
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '') || (e.target && e.target.isContentEditable);
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey) { e.preventDefault(); if (palette.open) palette.close(); else openPalette(); return; }
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); openPalette(); return; }
      if (!palette.open) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (shown.length) { at = (at + (e.key === 'ArrowDown' ? 1 : shown.length - 1)) % shown.length; draw(); } }
      else if (e.key === 'Enter') { e.preventDefault(); if (shown[at]) window.location.href = shown[at].href; }
    });
    palette.querySelector('input').addEventListener('input', function () { at = 0; draw(); });
  }

  function start() { reveal(document); syncChecks(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  // Pages that refresh a part of themselves (htmx) get the same treatment for the new part.
  document.addEventListener('htmx:afterSwap', start);
})();
