(function () {
  var PDF_URL = 'assets/Mohamed_Embarez_Resume.pdf';
  var PDF_NAME = 'Mohamed_Embarez_Resume.pdf';
  var site = document.querySelector('.site');
  var toggle = document.getElementById('themeToggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  // Theme: light by default, remembers the visitor's choice
  function applyTheme(dark) {
    site.classList.toggle('dark', dark);
    toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#0C141E' : '#F6F5F1');
  }
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  applyTheme(saved === 'dark');
  toggle.addEventListener('click', function () {
    var dark = !site.classList.contains('dark');
    applyTheme(dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  });

  // Resume preview
  var modal = document.getElementById('resumeModal');
  var statusEl = document.getElementById('resumeStatus');
  var lastFocus = null;
  var cachedFile = null;

  function setStatus(text) { statusEl.textContent = text || ''; }

  function getFile() {
    if (cachedFile) return Promise.resolve(cachedFile);
    return fetch(PDF_URL)
      .then(function (r) { if (!r.ok) throw new Error('load'); return r.blob(); })
      .then(function (blob) {
        cachedFile = new File([blob], PDF_NAME, { type: 'application/pdf' });
        return cachedFile;
      });
  }

  function openModal() {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    setStatus('');
    document.getElementById('closeResume').focus();
    getFile().catch(function () {});
  }
  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    setStatus('');
    if (lastFocus) lastFocus.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-resume]'), function (btn) {
    btn.addEventListener('click', openModal);
  });
  document.getElementById('closeResume').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  function isIOS() {
    var ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function canShareFile(file) {
    try { return !!(navigator.canShare && navigator.canShare({ files: [file] })); } catch (e) { return false; }
  }
  function plainDownload(file) {
    var url = URL.createObjectURL(file);
    var a = document.createElement('a');
    a.href = url;
    a.download = PDF_NAME;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
    setStatus('Your download has started.');
  }

  // Download: "Save as" window on desktop Chrome/Edge, Save to Files on iPhone/iPad,
  // standard download elsewhere
  document.getElementById('downloadResume').addEventListener('click', async function () {
    var file;
    try { file = await getFile(); } catch (e) { setStatus('The file could not be loaded. Please try again.'); return; }

    if (window.showSaveFilePicker) {
      try {
        var handle = await window.showSaveFilePicker({
          suggestedName: PDF_NAME,
          types: [{ description: 'PDF document', accept: { 'application/pdf': ['.pdf'] } }]
        });
        var writable = await handle.createWritable();
        await writable.write(file);
        await writable.close();
        setStatus('Resume saved.');
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') { setStatus(''); return; }
      }
    }
    if (isIOS() && canShareFile(file)) {
      try {
        await navigator.share({ files: [file], title: 'Mohamed Embarez - Resume' });
        setStatus('');
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') { setStatus(''); return; }
      }
    }
    plainDownload(file);
  });

  // Share: the device's own share menu with the PDF attached
  document.getElementById('shareResume').addEventListener('click', async function () {
    var file;
    try { file = await getFile(); } catch (e) { setStatus('The file could not be loaded. Please try again.'); return; }
    if (canShareFile(file)) {
      try {
        await navigator.share({
          files: [file],
          title: 'Mohamed Embarez - Resume',
          text: 'Resume of Mohamed Embarez, Senior Product Manager'
        });
        setStatus('');
      } catch (e) {
        if (!(e && e.name === 'AbortError')) setStatus('Sharing was blocked. Please download the PDF and share it from your device.');
      }
      return;
    }
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Mohamed Embarez - Resume', url: new URL(PDF_URL, location.href).href });
        setStatus('');
      } catch (e) {
        if (!(e && e.name === 'AbortError')) setStatus('Sharing was blocked. Please download the PDF and share it from your device.');
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(new URL(PDF_URL, location.href).href);
      setStatus('Link to the resume copied. Paste it anywhere to share.');
    } catch (e) {
      setStatus('This browser cannot share files. Please download the PDF and share it from your device.');
    }
  });
})();
