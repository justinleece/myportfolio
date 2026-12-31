/* Light/dark theme, shared by every page. Loaded in <head>, ahead of the page
   content, so the right theme is set before anything paints.
   Follows the visitor's system setting until they use the toggle; after that
   their choice is remembered. */

(function () {
  'use strict';

  var KEY = 'theme';
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');

  // Storage can be blocked by privacy settings; the toggle still works, it just
  // isn't remembered.
  function saved() {
    try {
      var t = localStorage.getItem(KEY);
      return t === 'dark' || t === 'light' ? t : null;
    } catch (e) { return null; }
  }

  function label() {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    btn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
    btn.title = 'Switch to ' + next + ' mode';
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    label();
  }

  function preferred() { return saved() || (system.matches ? 'dark' : 'light'); }

  apply(preferred());

  if (system.addEventListener) {
    system.addEventListener('change', function () { apply(preferred()); });
  }

  // Keep other open tabs of the site in step.
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) apply(preferred());
  });

  document.addEventListener('DOMContentLoaded', function () {
    label();
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
  });
})();
