// Plays YouTube links on the page instead of sending people to YouTube.
// YouTube only loads after a click. Without JavaScript the links work as normal links.
(() => {
  if (window.phVideoReady) return;
  window.phVideoReady = true;
  const links = '.ph-quote a[href*="youtube.com/watch"], .product__description a[href*="youtube.com/watch"]';
  let dialog;

  const build = () => {
    dialog = document.createElement('dialog');
    dialog.className = 'ph-video';
    dialog.setAttribute('aria-label', 'Video');
    dialog.innerHTML = '<button type="button" class="ph-video__close">Close</button><div class="ph-video__frame"></div>';
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog || event.target.closest('.ph-video__close')) dialog.close();
    });
    dialog.addEventListener('close', () => {
      dialog.querySelector('.ph-video__frame').replaceChildren();
    });
    document.body.append(dialog);
  };

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest(links);
    if (!link || !window.HTMLDialogElement) return;
    const id = new URL(link.href).searchParams.get('v');
    if (!/^[\w-]{11}$/.test(id || '')) return;
    event.preventDefault();
    if (!dialog) build();
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
    frame.title = 'Video player';
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    dialog.querySelector('.ph-video__frame').replaceChildren(frame);
    dialog.showModal();
  });
})();
