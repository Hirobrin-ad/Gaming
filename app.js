applyLanguage(currentLanguage);
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(error=>console.warn('Offline cache unavailable:',error.message));
}
