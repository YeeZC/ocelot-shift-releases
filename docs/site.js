const selectors = document.querySelectorAll('[data-scene]');
const panels = document.querySelectorAll('[data-panel]');

function selectScene(index) {
  for (const selector of selectors) {
    selector.setAttribute('aria-pressed', String(selector.dataset.scene === index));
  }
  for (const panel of panels) panel.hidden = panel.dataset.panel !== index;
}

for (const selector of selectors) {
  selector.onclick = () => selectScene(selector.dataset.scene);
}
for (const link of document.querySelectorAll('[data-open]')) {
  link.onclick = () => {
    selectScene(link.dataset.open);
    selectors[Number(link.dataset.open)].focus({ preventScroll: true });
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
