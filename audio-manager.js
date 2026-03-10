// Global Audio Manager - Save to e:\gift\audio-manager.js
(function() {
  // Initialize audio manager on every page
  function initAudioManager() {
    const audio = document.querySelector('audio.bg-music');
    if (!audio) return;

    // Restore playback state from previous page
    const savedTime = sessionStorage.getItem('audioTime');
    const wasPlaying = sessionStorage.getItem('audioPlaying') === 'true';

    if (savedTime) {
      audio.currentTime = parseFloat(savedTime);
    }

    // Always start playing
    audio.play().catch(err => console.log('Autoplay prevented:', err));

    // Save playback state before page unload
    window.addEventListener('beforeunload', function() {
      sessionStorage.setItem('audioTime', audio.currentTime);
      sessionStorage.setItem('audioPlaying', !audio.paused);
    });

    // Also save periodically while playing
    audio.addEventListener('timeupdate', function() {
      sessionStorage.setItem('audioTime', audio.currentTime);
      sessionStorage.setItem('audioPlaying', !audio.paused);
    });

    // Handle audio end and loop
    audio.addEventListener('ended', function() {
      audio.currentTime = 0;
      audio.play();
    });
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAudioManager);
  } else {
    initAudioManager();
  }
})();
