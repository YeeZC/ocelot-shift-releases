const notes = Array.from(document.querySelectorAll('[data-note]'));
function showNote(index) {
  for (const button of notes) {
    const selected = button.dataset.note === index;
    button.setAttribute('aria-pressed', String(selected));
    document.getElementById('note-' + button.dataset.note).hidden = !selected;
  }
}
for (const button of notes) button.onclick = () => showNote(button.dataset.note);
for (const link of document.querySelectorAll('[data-link]')) {
  link.onclick = () => {
    showNote(link.dataset.link);
    notes[Number(link.dataset.link)].focus({preventScroll:true});
  };
}

// Keep the bundled installer link usable when GitHub API access is unavailable.
async function resolveDownload() {
  const response = await fetch('https://api.github.com/repos/YeeZC/ocelot-shift-releases/releases/latest');
  if (!response.ok) return;
  const release = await response.json();
  const dmg = release.assets.find(asset => /-macOS-arm64\.dmg$/.test(asset.name));
  if (dmg?.browser_download_url.startsWith('https://github.com/YeeZC/ocelot-shift-releases/releases/download/')) {
    document.querySelector('[data-download]').href = dmg.browser_download_url;
  }
}
resolveDownload().catch(() => {});
