const cameras = [
  { name: 'Red V-Raptor', type: 'DIGITAL', img: 'images/red-v-raptor.webp' },
  { name: 'Sony Venice', type: 'DIGITAL', img: 'images/sony-venice.webp' },
  { name: 'IMAX Film Camera', type: 'FILM', img: 'images/imax-film-camera.webp' },
  { name: 'Arri Alexa 35', type: 'DIGITAL', img: 'images/arri-alexa-35.webp' },
  { name: 'Arriflex 16SR', type: 'FILM', img: 'images/arriflex-16sr.webp' },
  { name: 'Panavision Millennium DXL2', type: 'FILM', img: 'images/panavision-dxl2.webp' },
];

const lenses = [
  { name: 'Helios', type: 'SPHERICAL', img: 'images/helios.webp' },
  { name: 'ARRI Signature', type: 'SPHERICAL', img: 'images/arri-signature-prime.webp' },
  { name: 'Cooke S4', type: 'SPHERICAL', img: 'images/cooke-s4.webp' },
  { name: 'Hawk V-Lite', type: 'ANAMORPHIC', img: 'images/hawk-v-lite.webp' },
  { name: 'Canon K-35', type: 'SPHERICAL', img: 'images/canon-k35.webp' },
  { name: 'Panavision C', type: 'ANAMORPHIC', img: 'images/panavision-c-series.webp' },
  { name: 'Zeiss Ultra Prime', type: 'SPHERICAL', img: 'images/zeiss-ultra-prime.webp' },
  { name: 'Petzval', type: 'SPHERICAL', img: 'images/petzval.webp' },
  { name: 'Lensbaby', type: 'SPECIAL', img: 'images/lensbaby.webp' },
  { name: 'Laowa Macro', type: 'SPHERICAL', img: 'images/laowa-macro.webp' },
  { name: 'JDC Xtal Xpress', type: 'ANAMORPHIC', img: 'images/jdc-xtal-xpress.webp' },
];

const focalLengths = [8, 14, 35, 50];

const apertureOptions = [
  { label: 'f/1.4', img: 'images/aperture-f1.4.webp' },
  { label: 'f/4', img: 'images/aperture-f4.webp' },
  { label: 'f/11', img: 'images/aperture-f11.webp' },
];

const state = { camera: 0, lens: 0, focal: 3, aperture: 0 };

// Build scroll items
function buildTrack(trackId, items, stateKey, renderItem) {
  const track = document.getElementById(trackId);
  track.innerHTML = '';
  items.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'scroll-item' + (i === state[stateKey] ? ' selected' : '');
    el.innerHTML = renderItem(item, i);
    el.addEventListener('click', () => {
      state[stateKey] = i;
      updateAll();
      // Smooth scroll to center
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
    track.appendChild(el);
  });
  // Scroll to selected on init
  const selected = track.querySelector('.selected');
  if (selected) {
    setTimeout(() => selected.scrollIntoView({ inline: 'center', block: 'nearest' }), 50);
  }
}

function renderCameraItem(cam) {
  return `
    <div class="item-img"><img src="${cam.img}" alt="${cam.name}"></div>
    <div class="item-type">${cam.type}</div>
    <div class="item-name">${cam.name}</div>
  `;
}

function renderLensItem(lens) {
  return `
    <div class="item-img"><img src="${lens.img}" alt="${lens.name}"></div>
    <div class="item-type">${lens.type}</div>
    <div class="item-name">${lens.name}</div>
  `;
}

function renderFocalItem(fl) {
  return `
    <div class="item-value">${fl}</div>
    <div class="item-unit">mm</div>
  `;
}

function renderApertureItem(apt) {
  return `
    <div class="item-img aperture-thumb"><img src="${apt.img}" alt="${apt.label}"></div>
    <div class="item-name">${apt.label}</div>
  `;
}

function updateAll() {
  // Header
  document.getElementById('currentSetupImg').src = cameras[state.camera].img;
  document.getElementById('currentFocal').textContent = focalLengths[state.focal];

  // Rebuild tracks (update selection)
  buildTrack('cameraTrack', cameras, 'camera', renderCameraItem);
  buildTrack('lensTrack', lenses, 'lens', renderLensItem);
  buildTrack('focalTrack', focalLengths, 'focal', renderFocalItem);
  buildTrack('apertureTrack', apertureOptions, 'aperture', renderApertureItem);
}

// Save
document.querySelector('.save-btn').addEventListener('click', () => {
  const btn = document.querySelector('.save-btn');
  btn.textContent = '✓ Saved!';
  btn.style.color = '#afd9bf';
  setTimeout(() => { btn.textContent = '+ Save setup'; btn.style.color = ''; }, 1500);
});

// Tabs
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// Enable horizontal scrolling with mouse wheel on all scroll tracks
function setupWheelScroll() {
  document.querySelectorAll('.scroll-track').forEach(track => {
    track.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > 0) {
        e.preventDefault();
        track.scrollBy({ left: e.deltaY * 2, behavior: 'smooth' });
      }
    }, { passive: false });
  });
}

// Init
updateAll();
setupWheelScroll();
