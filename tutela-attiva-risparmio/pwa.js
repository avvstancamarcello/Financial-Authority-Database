(() => {
  const button = document.getElementById('savings-pwa-install');
  const status = document.getElementById('savings-pwa-status');
  let deferredPrompt = null;

  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('/tutela-attiva-risparmio/service-worker.js', { scope: '/tutela-attiva-risparmio/' })
      .catch(error => {
        console.error('Registrazione della PWA non riuscita:', error);
        status.textContent = 'Installazione non disponibile. Riprova quando sei online.';
      });
  } else {
    status.textContent = 'Installazione non disponibile in questo browser o contesto.';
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
      status.textContent = (await prompt.userChoice).outcome === 'accepted'
        ? 'Richiesta di installazione accettata.'
        : 'Installazione annullata.';
    } catch (error) {
      console.error('Richiesta di installazione non riuscita:', error);
      status.textContent = 'Installazione non riuscita. Riprova dal menu del browser.';
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    button.hidden = true;
    status.textContent = 'App installata.';
  });
})();
