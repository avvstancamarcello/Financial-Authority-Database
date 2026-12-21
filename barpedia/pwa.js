(() => {
  const button = document.getElementById('barpedia-install');
  const status = document.getElementById('barpedia-install-status');
  let deferredPrompt = null;

  function setStatus(state) {
    status.dataset.pwaStatus = state;
    window.dispatchEvent(new Event('barpedia:pwa-status'));
  }

  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('/barpedia/service-worker.js', { scope: '/barpedia/' })
      .catch(error => {
        console.error('Bar-pedia service worker registration failed:', error);
        setStatus('unavailable');
      });
  } else {
    setStatus('unavailable');
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredPrompt = event;
    button.hidden = false;
  });

  button.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    const prompt = deferredPrompt;
    deferredPrompt = null;
    button.hidden = true;
    try {
      await prompt.prompt();
      setStatus((await prompt.userChoice).outcome === 'accepted' ? 'requested' : 'cancelled');
    } catch (error) {
      console.error('Bar-pedia installation prompt failed:', error);
      setStatus('failed');
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    button.hidden = true;
    setStatus('installed');
  });
})();
