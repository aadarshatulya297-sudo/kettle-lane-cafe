// main.js: the page. It puts the open-or-closed sign at the top, marks today in the hours table, and runs
// the Menu button that shows the links on phones.
import { HOURS, isOpen, statusText } from './hours.js';

const $ = (selector) => document.querySelector(selector);

// Add ?now=2026-12-07T20:45 to the address to see the sign at another moment (that one is a Monday evening).
const params = new URLSearchParams(location.search);
const parsedDate = params.has('now') ? new Date(params.get('now')) : new Date();
const now = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;

function showSign() {
  const sign = $('#status');
  const visitStatus = $('#visit-status');
  try {
    const open = isOpen(HOURS, now);
    const message = statusText(HOURS, now);
    const closingSoon = open && message.startsWith('Closing soon');

    sign.dataset.open = String(open);
    sign.dataset.soon = String(closingSoon);
    sign.textContent = message;

    if (visitStatus) {
      visitStatus.dataset.open = String(open);
      visitStatus.dataset.soon = String(closingSoon);
      visitStatus.textContent = message;
    }
  } catch (err) {
    sign.textContent = 'See the opening hours below';
    showProblem(err);
  }

  const today = $(`#hours-rows tr[data-day="${now.getDay()}"]`);
  if (today) {
    today.classList.add('today');
    const tag = document.createElement('span');
    tag.className = 'today-tag';
    tag.textContent = ' (today)';
    today.querySelector('th').append(tag);
  }
}

/**
 * Toggle the mobile navigation menu state and manage keyboard focus.
 */
function setupMenu() {
  const button = $('.menu-button');
  const list = $('#site-nav');
  if (!button || !list) return;

  function setMenu(open) {
    button.setAttribute('aria-expanded', String(open));
    if (open) {
      const firstLink = list.querySelector('a');
      if (firstLink) firstLink.focus();
    }
  }

  button.addEventListener('click', () => {
    const isCurrentlyOpen = button.getAttribute('aria-expanded') === 'true';
    setMenu(!isCurrentlyOpen);
  });

  list.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setMenu(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      button.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (
      button.getAttribute('aria-expanded') === 'true' &&
      !event.target.closest('.site-header')
    ) {
      setMenu(false);
    }
  });

  const desktopQuery = window.matchMedia('(min-width: 48rem)');
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches && button.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
    }
  });
}

/**
 * Ensure every same-page anchor link (including repeat clicks on the active hash)
 * scrolls cleanly to its target section below the sticky header.
 */
function setupAnchorNavigation() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;

    const target = $(hash);
    if (!target) return;

    event.preventDefault();
    const behavior = reducedMotion.matches ? 'auto' : 'smooth';

    if (location.hash !== hash) {
      history.pushState(null, '', hash);
    }

    requestAnimationFrame(() => {
      if (hash === '#top') {
        window.scrollTo({ top: 0, behavior });
      } else {
        target.scrollIntoView({ behavior, block: 'start' });
      }

      if (hash === '#main') {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  });
}

// A TODO that is not written yet: say so at the bottom of the page. The note keeps the earliest TODO.
let shownTodo = Infinity;
function showProblem(err) {
  const box = $('#todo-note');
  const todo = /^TODO (\d+)/.exec(err.message);
  if (todo && Number(todo[1]) > shownTodo) return;
  if (todo) shownTodo = Number(todo[1]);
  box.textContent = todo
    ? `${err.message}. Write it, save, and reload the page. node check.mjs shows what it must do.`
    : `Something went wrong: ${err.message}. Press F12 and open the Console to see where.`;
  box.hidden = false;
}

showSign();
setupMenu();
setupAnchorNavigation();
window.kettleLane = { now };          // for trying things in the console
