/* Justin Lee — Portfolio
   Two small behaviors: a mobile nav toggle and nav-link highlighting on scroll. */

(function () {
  'use strict';

  /* ----------------------------------------------------- mobile nav --- */

  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    // Collapse the menu after tapping a link so the target section is visible.
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* -------------------------------------------------------- scrollspy --- */
  // Only runs on pages whose nav points at in-page sections.

  var sections = [].slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = {};

  if (links) {
    [].forEach.call(links.querySelectorAll('a[href^="#"]'), function (a) {
      navLinks[a.getAttribute('href').slice(1)] = a;
    });
  }

  if (!sections.length || !Object.keys(navLinks).length) return;

  function setActive(id) {
    for (var key in navLinks) {
      navLinks[key].classList.toggle('active', key === id);
    }
  }

  if ('IntersectionObserver' in window) {
    var visible = {};

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });

      // Highlight the topmost section currently in view.
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) {
          setActive(sections[i].id);
          return;
        }
      }
    }, {
      // Shrink the viewport so a section counts as "current" once it reaches
      // the upper third of the screen, rather than the moment it peeks in.
      rootMargin: '-25% 0px -60% 0px'
    });

    sections.forEach(function (section) { observer.observe(section); });
  }
})();
