(() => {
  const mount = document.querySelector('[data-site-footer]');
  if (!mount) return;

  const scriptUrl = document.currentScript?.src || window.location.href;
  const footerUrl = new URL('../components/footer.html', scriptUrl);

  fetch(footerUrl)
    .then(response => {
      if (!response.ok) throw new Error(`Footer request failed: ${response.status}`);
      return response.text();
    })
    .then(html => {
      const parsed = new DOMParser().parseFromString(html, 'text/html');
      const sharedFooter = parsed.querySelector('[data-site-footer]');
      if (!sharedFooter || sharedFooter.dataset.footerVersion === mount.dataset.footerVersion) return;
      mount.replaceWith(document.importNode(sharedFooter, true));
    })
    .catch(error => {
      console.error('SG Pixels footer refresh failed; using the page fallback.', error);
    });
})();
