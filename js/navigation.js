(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const toggle = header.querySelector('.menu-toggle');
  const toggleLabel = toggle?.querySelector('.menu-label');
  const nav = header.querySelector('.main-nav');
  const groups = [...header.querySelectorAll('.nav-group')];
  const mobile = window.matchMedia('(max-width: 1100px)');
  const hoverable = window.matchMedia('(hover: hover) and (pointer: fine)');
  const hoverCloseTimers = new WeakMap();
  const cancelHoverClose = (group) => {
    const timer = hoverCloseTimers.get(group);
    if (timer) clearTimeout(timer);
    hoverCloseTimers.delete(group);
  };
  const scheduleHoverClose = (group) => {
    cancelHoverClose(group);
    const timer = setTimeout(() => {
      if (!group.matches(':hover')) group.open = false;
      hoverCloseTimers.delete(group);
    }, 250);
    hoverCloseTimers.set(group, timer);
  };
  const closeMenu = (returnFocus = false) => {
    header.classList.remove('menu-open');
    toggle?.setAttribute('aria-expanded', 'false');
    if (toggleLabel) toggleLabel.textContent = 'Menu';
    groups.forEach((group) => {
      cancelHoverClose(group);
      group.open = false;
    });
    if (returnFocus) toggle?.focus();
  };
  toggle?.addEventListener('click', () => {
    const isOpen = header.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    if (toggleLabel) toggleLabel.textContent = isOpen ? 'Close' : 'Menu';
    if (!isOpen) groups.forEach((group) => { group.open = false; });
  });
  groups.forEach((group) => {
    const summary = group.querySelector('summary');
    const menu = group.querySelector('.nav-menu');
    group.addEventListener('pointerenter', (event) => {
      if (hoverable.matches && !mobile.matches && event.pointerType === 'mouse') {
        cancelHoverClose(group);
        group.open = true;
      }
    });
    group.addEventListener('pointerleave', (event) => {
      if (hoverable.matches && !mobile.matches && event.pointerType === 'mouse') scheduleHoverClose(group);
    });
    menu?.addEventListener('pointerenter', (event) => {
      if (hoverable.matches && !mobile.matches && event.pointerType === 'mouse') {
        cancelHoverClose(group);
        group.open = true;
      }
    });
    menu?.addEventListener('pointerleave', (event) => {
      if (hoverable.matches && !mobile.matches && event.pointerType === 'mouse') scheduleHoverClose(group);
    });
    summary?.addEventListener('click', (event) => {
      if (hoverable.matches && !mobile.matches) {
        event.preventDefault();
        cancelHoverClose(group);
        group.open = true;
      }
    });
    group.addEventListener('focusin', () => {
      if (hoverable.matches && !mobile.matches) {
        cancelHoverClose(group);
        group.open = true;
      }
    });
    group.addEventListener('focusout', (event) => {
      if (!group.contains(event.relatedTarget) && !group.matches(':hover')) scheduleHoverClose(group);
    });
    group.addEventListener('toggle', () => {
      if (group.open) groups.filter((other) => other !== group).forEach((other) => {
        cancelHoverClose(other);
        other.open = false;
      });
    });
  });
  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu(true);
  });
  nav?.querySelectorAll('a').forEach((link) => {
    const target = new URL(link.href, window.location.href);
    const current = window.location.pathname.replace(/\/+$/, '') || '/';
    const destination = target.pathname.replace(/\/+$/, '') || '/';
    if (current === destination) {
      link.setAttribute('aria-current', 'page');
      link.closest('.nav-group')?.querySelector('summary')?.classList.add('is-current');
    }
    link.addEventListener('click', () => { if (mobile.matches) closeMenu(); });
  });
  mobile.addEventListener('change', () => closeMenu());
})();
