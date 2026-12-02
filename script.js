/* =========================================================
   NATUR — Stony Brook field map
   Vanilla JS + Leaflet
   ========================================================= */

// ---------- TILE CONFIG (no API key required) ----------
// Esri World Light Gray Canvas — grayscale, truly keyless.
// Other keyless options:
//   Esri Light Gray base:   https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}
//   Esri Light Gray labels: https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}
//   OpenTopoMap (hikes):    https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png   (subdomains: 'abc')
//   Standard OSM:           https://tile.openstreetmap.org/{z}/{x}/{y}.png
const TILE_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';
const TILE_ATTR = 'Tiles &copy; <a href="https://www.esri.com/">Esri</a>';

// ---------- MEDIA ----------
// Audio + photo filenames per place (relative to /audio and /images).
const MEDIA = {
  schiff: {
    audio: 'audio/Schiff Preserve.m4a',
    images: ['schiff-1.JPG', 'schiff-2.JPG', 'schiff-3.JPG', 'schiff-4.JPG', 'schiff-5.jpg']
  },
  village: {
    audio: 'audio/Soundwalk Stony Brook Village.m4a',
    images: ['village-1.JPG', 'village-2.jpg', 'village-3.jpeg']
  },
  boulders: {
    audio: 'audio/Soundwalk Boulders.m4a',
    images: ['boulder-1.JPG', 'boulder-2.JPG']
  },
  rooftop: {
    audio: 'audio/Soundwalk rooftop garden.m4a',
    images: ['microfarm-1.JPG', 'microfarm-2.JPG', 'microfarm-3.JPG', 'microfarm-4.JPG', 'microfarm-5.JPG']
  },
  beach: {
    audio: 'audio/Soundwalk Stony Brook Beach.m4a',
    images: ['beach-1.JPG', 'beach-2.JPG', 'beach-3.JPG', 'beach-4.JPG', 'sbbeach-1.avif', 'sbbeach-2.avif']
  },
  millpond: {
    audio: 'audio/T. Bayles Minuse Mill Pond Park Soundwalk.m4a',
    images: ['millPondPark.JPG', 'millPondPark-1.JPG', 'millPondPark-2.JPG', 'millPondPark-3.JPG', 'millPondPark-4.JPG', 'millPondPark-5.JPG', 'millPondPark-6.JPG', 'millPondPark-7.JPG', 'millPondPark-8.JPG', 'millPondPark-9.jpg']
  },
  rothpond: {
    audio: 'audio/Roth pond.m4a',
    images: ['rothPond-1.JPG', 'rothPond-2.JPG', 'rothPond-4.jpg', 'rothPond-5.jpg', 'rothPond-6.jpg']
  },
  pollinator: {
    audio: 'audio/Soundwalk pollinator garden.m4a',
    images: ['pollinator-1.webp', 'pollinator-2.jpg', 'pollinator-3.jpg']
  }
};

// ---------- DATA ----------
// Coordinates are approximate — tune these to your preferred pins.
const PLACES = [
  {
    id: 'schiff',
    num: '01',
    title: 'Ashley Schiff Memorial Park Preserve',
    coords: [40.9135, -73.1197],
    tag: 'Preserve · Woodland',
    ambient: 'Rustling leaves (possibly some squirrels?), distant landscaping.',
    context: `The Ashley Schiff Memorial Park Preserve (located between Roth Quad and the Marine Science Research Center) serves to honor Dr. Ashley Schiff. Dr. Schiff was a beloved political science professor and naturalist from the early years of Stony Brook University whose expertise was in forest management policy. The story goes that he once chained himself to the tallest conifer on campus to save it from being cleared. Schiff suddenly passed away on October 1, 1969 and the preserve was created soon after as a memorial, encouraged by his students and the university president. In 1970, former U.S. Secretary of the Interior Stewart Udall dedicated it at a public ceremony. The preserve itself covers the woods that Dr. Schiff would often walk with his students. It sits on the Harbor Hill moraine, and its glacial landforms include small ridges, valleys, and kettle holes. The preserve is home to a diverse number of species such as garter snakes, Virginia opossums, rabbits, chipmunks, and box turtles, along with two hybrid chestnut trees planted to help bring back the blight-stricken American chestnut. For decades, the Schiff preserve has been used for education, recreation, and conservation, and in July 2024 the Stony Brook Council permanently protected about 25.6 acres as the Ashley Schiff Nature Preserve.`,
    themes: [
      `<em>Aldo Leopold, "The Land Ethic"</em>: Dr. Schiff saw these woods as a community worth protecting, not land to clear, and the university's permanent protection carries that respect forward.`
    ],
    refs: [
      'https://www.stonybrook.edu/commcms/traditions/landmarks.php',
      'https://www.stonybrook.edu/sbcouncil/resolutions/schiff-preserve-amended.html',
      'https://sbpress.com/2019/11/50-years-forever-wild-looking-back-on-the-ashley-schiff-preserve/'
    ]
  },
  {
    id: 'village',
    num: '02',
    title: 'Stony Brook Village',
    coords: [40.9211, -73.1432],
    tag: 'Village · Historic',
    ambient: 'Nearby landscaping machinery, creaking of door hinges, keys jingling from pedestrians, conversations.',
    context: `The Stony Brook Village Center exists partly by accident: Brooklyn residents Frank and Jennie Melville initially planned to visit the Hamptons but boarded the wrong train, and ended up in Stony Brook instead. Frank’s son Ward transformed the run-down village by founding a nonprofit called the Stony Brook Community Fund in 1939 and paying about $500,000 out of his own pocket to rebuild it as a "living Williamsburg." The result was a row of colonial-style shops, a two-acre green that opens up views of the harbor, and a Federal-style post office with a big eagle on top that flaps its wings every hour. The center opened in July 1941 and has been owned and run by the private nonprofit Ward Melville Heritage Organization to this day. Melville’s contributions go past just the village, as he also donated 600 acres of land to Stony Brook University.`,
    themes: [
      `<em>Yi-Fu Tuan, Space and Place</em>: One family's accidental arrival grew into an attachment that turned a rundown town into a meaningful place.`
    ],
    refs: [
      'https://wmho.org/about-ward-melville-heritage-organization/',
      'https://www.longisland.com/news/05-08-16/stony-brook-village-75th-anniversary-exhibit.html'
    ]
  },
  {
    id: 'boulders',
    num: '03',
    title: 'Boulders',
    coords: [40.9162, -73.1250],
    tag: 'Campus · Geological',
    ambient: 'Leaves crunching underfoot, a group of runners passing by, beeps from a truck reversing.',
    context: `Walking around the Stony Brook campus, you may come across a seemingly random array of large rocks in the grass. In fact, there are several hundred of these granite boulders across campus. These boulders have been around for about 20,000 years, dropped by Ice Age era glaciers that once covered Long Island. When the campus’s first roads and buildings were being constructed, these boulders were dug up and worked into the landscape. Today, many of the boulders have become repurposed as colorful, painted markers for fraternities, sororities, and other student groups.`,
    themes: [
      `<em>Charrière & von Bismarck, Jungle</em>: The painted organization names are human labels on rocks that will outlast them by thousands of years.`
    ],
    refs: [
      'https://www.stonybrook.edu/commcms/traditions/landmarks.php'
    ]
  },
  {
    id: 'rooftop',
    num: '04',
    title: 'Stony Brook Heights Rooftop Micro-Farm',
    coords: [40.9091, -73.1163],
    tag: 'Farm · Farm-to-bedside',
    ambient: 'Dull generator hum (the "hair dryer" sound), light wind.',
    context: `Stony Brook Heights is a micro-farm on the third-floor deck of the Health Sciences Center on Stony Brook’s campus. It has 36 raised beds that cover 2,242 square feet and produces around 1,500 pounds of organic vegetables and herbs every growing season. The philosophy of the rooftop farm is "farm to bedside": grown produce goes straight into patient meals and the hospital kitchen serves around 1,800 to 2,000 of those meals every day. The farm is officially run by the Nutrition Division and Department of Clinical Nutrition, but much of the farm is actually maintained by student volunteers. Extra produce from the farm is donated each week to the campus food pantry, Stony Brook HOME (a free clinic run by students), the Stony Brook WIC program, and Hope House Ministries in Port Jefferson.`,
    themes: [
      `<em>Robin Wall Kimmerer, Braiding Sweetgrass</em>: Reciprocity: people care for the farm first, and it gives back food for patients and the community.`
    ],
    refs: [
      'https://www.stonybrookmedicine.edu/sustainability/key-initiatives/healthy-food/rooftop-farm'
    ]
  },
  {
    id: 'beach',
    num: '05',
    title: 'Stony Brook Beach',
    coords: [40.9307, -73.1352],
    tag: 'Coast · Salt Marsh',
    ambient: 'Crackling pebbles and sand (like radio static), heavy wind, water lapping, distant landscaping machinery.',
    context: `Stony Brook Beach, also known as Sand Street Beach by Stony Brook locals, is a small beach part of the Town of Brookhaven in the center of Stony Brook. From the shore, you can see the historic Gamecock Cottage, the West Meadow peninsula, Smithtown Bay, and Connecticut. The wetlands and salt marshes of the Stony Brook Harbor provide habitat for shorebirds such as egrets, osprey, and piping plovers. Before it became a beach town, Long Island was known by the Native Americans as "Sewanhacky" (Isle of Shells) who used its shores for fishing and for gathering clams and whelk to make wampum. In the mid-to-late 1800s, steamships and the Long Island Rail Road helped turn Long Island’s beaches into tourist destinations. Stony Brook followed that trend: in 1898, Israel and Evelina Hawkins opened Pine View House, a boarding house for up to 25 summer guests, just a five-minute walk from Sand Street and the nearby beaches.`,
    themes: [
      `<em>Joe Labriola's beach cleanup talk & Timothy Morton, "The Mesh"</em>: Most beach trash is runoff from roads and streams, so what happens on campus can end up on this shore.`
    ],
    refs: [
      'https://www.tvhs.org/post/isle-of-shells-a-history-of-long-island-beaches',
      'https://www.brookhavenny.gov/DocumentCenter/View/25702/Three-Village-Recreational-Guide'
    ]
  },
  {
    id: 'millpond',
    num: '06',
    title: 'T. Bayles Minuse Mill Pond Park',
    coords: [40.9170, -73.1484],
    tag: 'Pond · Spring-fed',
    ambient: 'Nearby car engine hum, gravel displacement, numerous bird species chirping.',
    context: `The T. Bayles Minuse Mill Pond Park is an eleven-acre, spring-fed waterway known as "Cutsgunsuck" (brook laden with stones) by the indigenous Setalcott people. The water from this pond has turned Stony Brook’s Grist Mill wheel since 1699. The park itself was dedicated to T. Bayles Minuse, Ward Melville's right-hand man in building Stony Brook Village, in 1981. The pond has been popular across generations of children who came to see the ducks and swans. In August 2024, a severe storm destroyed the Mill Pond Dam, collapsing part of Harbor Road and sending more than 11,000 cubic yards of water into Stony Brook Creek. The flood drained the pond and damaged the historic Grist Mill. The pond’s rebuilding has been delayed by disputes over responsibility and a FEMA denial of dam repair costs in December 2025. However, in June 2026, Governor Kathy Hochul committed $6.5 million in state funding to rebuilding the pond, bringing the total secured for the project to $9 million. Construction is currently set for 2027, with officials expecting the pond to refill naturally (due to it being spring-fed) once the new dam is built.`,
    themes: [
      `<em>Linda O'Keeffe, Soundscapes of a Changing Climate</em>: The drained pond shows how a changing landscape can leave a sense of emptiness and loss.`,
      `<em>Anna Tsing, The Mushroom at the End of the World</em>: Precarity, or life without a promise of stability.`
    ],
    refs: [
      'https://wmho.org/properties/',
      'https://www.cbsnews.com/newyork/news/long-island-historic-flooding-cleanup/'
    ]
  },
  {
    id: 'rothpond',
    num: '07',
    title: 'Roth Pond',
    coords: [40.9131, -73.1232],
    tag: 'Pond · Campus',
    ambient: 'Shoes on concrete, water filter hum, geese, students walking to class.',
    context: `Roth Pond sits at the center of the Roth Quad on Stony Brook campus. Construction of the pond began in December 1965 and finished in July 1967. The pond is named after the architects that designed it: Emery Roth & Sons. The pond was intentionally built with a winding, organic shape and surrounded by trees and shrubs, to make it look like it's always been there. During the peak of its construction in the late 1960s, the new pond was covered in slime in front of Cardozo, earning the nickname "Mudville." Professor Ashley Schiff (who also has a preserve dedicated to him) also planted azaleas and crab apple trees near the pond. Today, it is most known for the Roth Pond Regatta, which started on April 28, 1989, where students race across the pond in boats made only of cardboard and duct tape.`,
    themes: [
      `<em>Shay Arick, Second Nature</em>: The pond was shaped by human hands to look natural, as if it had always been there.`
    ],
    refs: [
      'https://library.stonybrook.edu/2019/05/10/30th-anniversary-of-the-roth-regatta/'
    ]
  },
  {
    id: 'pollinator',
    num: '08',
    title: 'Pollinator Garden',
    coords: [40.9157, -73.1237],
    tag: 'Garden · Pollinators',
    ambient: 'Distant engine hum from food trucks, students walking to class, light buzzing',
    context: `The Pollinator Garden was established to celebrate President Goldsmith's inauguration in 2026, with the broader purpose of facilitating growth and change for Stony Brook’s future. The garden was initially a raised garden bed in front of the Student Activities Center that didn't see much use. It was then filled with native, locally sourced plants from the Stony Brook area. Because these plants bloom at different times, local pollinators like bees and butterflies are able to feed throughout the season. Interestingly, the pollinator garden also supports the university's Bee Campus USA certification. The garden contributes to our campus by giving students hands-on learning opportunities, a spot for research and teaching for faculty, and a garden for visitors to admire. Establishing this garden helps to maintain healthy pollinator populations, which are key to keeping local ecosystems strong.`,
    themes: [
      `<em>Aldo Leopold, "The Land Ethic"</em>: Giving an unused space back to pollinators makes people "plain members and citizens" of the land, not its conquerors.`
    ],
    refs: [
      'https://www.stonybrook.edu/facilities/projects/Pollinator-Garden.html'
    ]
  }
];

// ---------- LEAFLET MAP ----------
const map = L.map('leafletMap', {
  center: [40.9215, -73.1300],
  zoom: 14,
  minZoom: 13,
  maxZoom: 17,
  zoomControl: true,
  scrollWheelZoom: true,
  attributionControl: true
});

L.tileLayer(TILE_URL, {
  attribution: TILE_ATTR,
  maxZoom: 19
}).addTo(map);

// Single reusable audio element — inspector lifecycle controls play/pause.
const audioEl = new Audio();
audioEl.preload = 'auto';

const MEDIA_ERR = {
  1: 'MEDIA_ERR_ABORTED',
  2: 'MEDIA_ERR_NETWORK (file could not be fetched)',
  3: 'MEDIA_ERR_DECODE (file is corrupt or codec unsupported)',
  4: 'MEDIA_ERR_SRC_NOT_SUPPORTED (404 or wrong MIME type)'
};

function syncAudioButton() {
  const btn = document.querySelector('.inspector__audio[data-audio]');
  if (!btn || !btn.dataset.audio) return;
  const playing = !audioEl.paused && audioEl.src && !audioEl.ended;
  btn.classList.toggle('is-playing', !!playing);
  btn.textContent = playing ? '■ Soundwalk' : '▶︎ Soundwalk';
}

audioEl.addEventListener('play',  () => { console.log('[audio] play fired'); syncAudioButton(); });
audioEl.addEventListener('pause', () => { console.log('[audio] pause fired'); syncAudioButton(); });
audioEl.addEventListener('ended', syncAudioButton);
audioEl.addEventListener('loadedmetadata', () => console.log('[audio] loaded:', audioEl.src, 'duration:', audioEl.duration + 's'));
audioEl.addEventListener('error', () => {
  const err = audioEl.error;
  console.error('[audio] ERROR for', audioEl.src, '→', err ? MEDIA_ERR[err.code] || `code ${err.code}` : 'unknown', err && err.message ? `(${err.message})` : '');
  syncAudioButton();
});

let loadedAudio = null;   // the soundwalk currently loaded into audioEl

function stopAudio() {
  audioEl.pause();
  audioEl.removeAttribute('src');
  audioEl.load();
  loadedAudio = null;
}

function playAudio(src) {
  if (!src) return;
  console.log('[audio] playAudio() requested:', src);
  // Same soundwalk already loaded → resume where it was paused.
  if (loadedAudio !== src) {
    // Let the browser handle URL encoding; double-encoding breaks lookup.
    audioEl.src = src;
    loadedAudio = src;
  }
  const p = audioEl.play();
  if (p && typeof p.catch === 'function') {
    p.then(() => console.log('[audio] play() promise resolved'))
     .catch((err) => {
       console.error('[audio] play() promise REJECTED →', err.name, err.message);
       console.error('        resolved src was:', audioEl.currentSrc || audioEl.src);
       syncAudioButton();
     });
  }
}

// Fit all markers into view
const group = L.featureGroup();

const markersById = {};

PLACES.forEach(p => {
  const icon = L.divIcon({
    html: `<div class="marker" data-id="${p.id}">${p.num}</div>`,
    className: '',
    iconSize: [34, 34],
    iconAnchor: [17, 17]
  });

  const m = L.marker(p.coords, { icon, riseOnHover: true }).addTo(map);

  // Hover → lightweight label
  m.bindTooltip(p.title, {
    direction: 'top',
    offset: [0, -18],
    className: 'mtip',
    opacity: 1
  });

  // Click → open inspector overlay (no leaflet popup)
  m.on('click', () => openInspector(p.id));

  m.on('mouseover', () => setActive(p.id, 'marker'));
  m.on('mouseout',  () => {
    if (inspectorState.openId === p.id) return;
    setActive(null, 'marker');
  });

  group.addLayer(m);
  markersById[p.id] = m;
});

// Fit bounds with a little padding; this also sets the final zoom.
map.fitBounds(group.getBounds().pad(0.2));

// ---------- INSPECTOR ----------
const inspector      = document.getElementById('inspector');
const inspectorImg   = inspector.querySelector('.inspector__img');
const inspectorCtr   = inspector.querySelector('.inspector__counter');
const inspectorNum   = inspector.querySelector('.inspector__num');
const inspectorTtl   = inspector.querySelector('.inspector__title');
const inspectorAud   = inspector.querySelector('.inspector__audio');
const inspectorMore  = inspector.querySelector('.inspector__more');
const inspectorCloseBtn = inspector.querySelector('.inspector__close');
const inspectorPrev  = inspector.querySelector('.inspector__nav--prev');
const inspectorNext  = inspector.querySelector('.inspector__nav--next');
const mapCanvasEl    = document.querySelector('.map__canvas');

const inspectorState = { openId: null, images: [], idx: 0 };

function renderInspector() {
  const { images, idx } = inspectorState;
  const count = images.length;
  if (count > 0) {
    inspectorImg.src = `images/${encodeURI(images[idx])}`;
    inspectorImg.style.display = '';
  } else {
    inspectorImg.removeAttribute('src');
    inspectorImg.style.display = 'none';
  }
  inspectorCtr.textContent = count > 0
    ? `${String(idx + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`
    : '';
  inspectorCtr.style.display = count > 1 ? '' : 'none';
  inspectorPrev.style.display = count > 1 ? '' : 'none';
  inspectorNext.style.display = count > 1 ? '' : 'none';
}

// Scroll the page so the inspector (photo) sits fully in view just below the top bar.
function scrollInspectorIntoView() {
  const scrollEl = document.querySelector('.scroll');
  const barH = document.querySelector('.topbar').offsetHeight;
  const top = scrollEl.scrollTop + mapCanvasEl.getBoundingClientRect().top - barH - 16;
  scrollEl.scrollTo({ top, behavior: 'smooth' });
}

// Scroll back to the top of the map section.
function scrollToMapSection() {
  const scrollEl = document.querySelector('.scroll');
  scrollEl.scrollTo({ top: document.getElementById('map').offsetTop, behavior: 'smooth' });
}

function openInspector(id) {
  const p = PLACES.find(x => x.id === id);
  if (!p) return;
  const media = MEDIA[id] || {};

  inspectorState.openId = id;
  inspectorState.images = media.images || [];
  inspectorState.idx    = 0;

  inspectorNum.textContent = p.num;
  inspectorTtl.textContent = p.title;
  inspectorMore.dataset.id = id;

  if (media.audio) {
    inspectorAud.dataset.audio = media.audio;
    inspectorAud.classList.remove('inspector__audio--empty');
    inspectorAud.textContent = '▶︎ Soundwalk';
    inspectorAud.disabled = false;
  } else {
    inspectorAud.dataset.audio = '';
    inspectorAud.classList.add('inspector__audio--empty');
    inspectorAud.textContent = 'No soundwalk';
    inspectorAud.disabled = true;
  }

  renderInspector();
  inspector.classList.add('is-open');
  inspector.setAttribute('aria-hidden', 'false');
  mapCanvasEl.classList.add('is-inspecting');
  scrollInspectorIntoView();
  syncCanvasAbovePanel();

  setActive(id, 'marker');
  // No autoplay: stop any previous place's soundwalk; the user presses ▶ to listen.
  stopAudio();

  setTimeout(() => {
    map.invalidateSize({ pan: false });
    map.setView(p.coords, map.getZoom(), { animate: false });
  }, 500);
}

function closeInspector() {
  inspector.classList.remove('is-open');
  inspector.setAttribute('aria-hidden', 'true');
  mapCanvasEl.classList.remove('is-inspecting');
  syncCanvasAbovePanel();
  inspectorState.openId = null;
  stopAudio();
  setActive(null, 'marker');
  scrollToMapSection();
  setTimeout(() => {
    map.invalidateSize({ pan: false });
    map.fitBounds(group.getBounds().pad(0.2));
  }, 500);
}

inspectorPrev.addEventListener('click', () => {
  const count = inspectorState.images.length;
  if (count <= 1) return;
  inspectorState.idx = (inspectorState.idx - 1 + count) % count;
  renderInspector();
});
inspectorNext.addEventListener('click', () => {
  const count = inspectorState.images.length;
  if (count <= 1) return;
  inspectorState.idx = (inspectorState.idx + 1) % count;
  renderInspector();
});
inspectorAud.addEventListener('click', () => {
  if (inspectorAud.classList.contains('inspector__audio--empty')) return;
  if (audioEl.paused) playAudio(inspectorAud.dataset.audio);
  else audioEl.pause();
});
inspectorMore.addEventListener('click', () => {
  if (inspectorState.openId) openPanel(inspectorState.openId);
});
inspectorCloseBtn.addEventListener('click', closeInspector);

document.addEventListener('keydown', (e) => {
  if (!inspector.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeInspector();
  else if (e.key === 'ArrowLeft') inspectorPrev.click();
  else if (e.key === 'ArrowRight') inspectorNext.click();
});

// ---------- PLACES LIST ----------
const placesOl = document.getElementById('placesOl');
PLACES.forEach(p => {
  const li = document.createElement('li');
  li.className = 'place';
  li.dataset.id = p.id;
  li.innerHTML = `
    <span class="place__num">${p.num}</span>
    <span class="place__title">${p.title}</span>
    <span class="place__meta">${p.tag}</span>
  `;
  li.addEventListener('mouseenter', () => {
    setActive(p.id, 'list');
    markersById[p.id].openTooltip();
  });
  li.addEventListener('mouseleave', () => {
    setActive(null, 'list');
    markersById[p.id].closeTooltip();
  });
  li.addEventListener('click', () => {
    openInspector(p.id);
    openPanel(p.id);
  });
  placesOl.appendChild(li);
});

// ---------- ACTIVE STATE SYNC ----------
function setActive(id /*, source */) {
  document.querySelectorAll('.place').forEach(el => {
    el.classList.toggle('is-active', el.dataset.id === id);
  });
  document.querySelectorAll('.marker').forEach(el => {
    el.classList.toggle('is-active', el.dataset.id === id);
  });
}

// ---------- DETAIL PANEL ----------
const panel       = document.getElementById('panel');
const panelNum    = document.getElementById('panelNum');
const panelTitle  = document.getElementById('panelTitle');
const panelAmb    = document.getElementById('panelAmbient');
const panelCtx    = document.getElementById('panelContext');
const panelThemes = document.getElementById('panelThemes');
const panelPrev   = document.getElementById('panelPrev');
const panelNext   = document.getElementById('panelNext');

let currentIndex = 0;

// Keep the photo viewer sharp beside the field note: lift it above the blurred
// backdrop, but only when it sits fully left of the panel card (no overlap).
function syncCanvasAbovePanel() {
  const panelOpen = panel.classList.contains('is-open');
  const inspecting = mapCanvasEl.classList.contains('is-inspecting');
  const cardLeft = window.innerWidth - panel.querySelector('.panel__card').offsetWidth;
  const fitsBeside = mapCanvasEl.getBoundingClientRect().right <= cardLeft;
  mapCanvasEl.classList.toggle('is-above-panel', panelOpen && inspecting && fitsBeside);
}
window.addEventListener('resize', syncCanvasAbovePanel);

function openPanel(id) {
  const idx = PLACES.findIndex(p => p.id === id);
  if (idx === -1) return;
  currentIndex = idx;
  renderPanel();
  panel.classList.add('is-open');
  panel.setAttribute('aria-hidden', 'false');
  syncCanvasAbovePanel();
}

function closePanel() {
  panel.classList.remove('is-open');
  panel.setAttribute('aria-hidden', 'true');
  syncCanvasAbovePanel();
}

function renderPanel() {
  const p = PLACES[currentIndex];
  panelNum.textContent   = p.num + ' / 08';
  panelTitle.textContent = p.title;
  panelAmb.textContent   = p.ambient;
  panelCtx.textContent   = p.context;
  panelThemes.innerHTML  = (p.themes || []).map(t => `<li>${t}</li>`).join('');
  panelThemes.parentElement.style.display = (p.themes && p.themes.length) ? '' : 'none';
}

// Advance panel + inspector together so photos/audio stay in sync with the field note.
function stepPanel(direction) {
  currentIndex = (currentIndex + direction + PLACES.length) % PLACES.length;
  renderPanel();
  const p = PLACES[currentIndex];
  if (inspectorState.openId) {
    openInspector(p.id);
  } else {
    map.flyTo(p.coords, Math.max(map.getZoom(), 15), { duration: 0.6 });
  }
}

panelPrev.addEventListener('click', () => stepPanel(-1));
panelNext.addEventListener('click', () => stepPanel(+1));

document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closePanel));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePanel();
  if (!panel.classList.contains('is-open')) return;
  if (e.key === 'ArrowLeft') panelPrev.click();
  if (e.key === 'ArrowRight') panelNext.click();
});

// ---------- REFERENCES ----------
const refsGrid = document.getElementById('refsGrid');
PLACES.forEach(p => {
  if (!p.refs || !p.refs.length) return;
  const group = document.createElement('div');
  group.className = 'ref-group';
  group.innerHTML = `
    <h4>${p.num} — ${p.title}</h4>
    <ul>
      ${p.refs.map(r => `<li><a href="${r}" target="_blank" rel="noopener">${r}</a></li>`).join('')}
    </ul>
  `;
  refsGrid.appendChild(group);
});

// ---------- TOPBAR NAV + ACTIVE STATE ----------
const scroller = document.querySelector('.scroll');
const navLinks = document.querySelectorAll('.topbar__nav a');

navLinks.forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById(a.dataset.target);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

const sections = document.querySelectorAll('.section');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.intersectionRatio > 0.55) {
      const id = entry.target.id;
      navLinks.forEach(a => a.classList.toggle('is-active', a.dataset.target === id));
      // Leaflet needs a size recalc when it enters the viewport the first time
      if (id === 'map') setTimeout(() => map.invalidateSize(), 250);
    }
  });
}, { root: scroller, threshold: [0.55, 0.8] });

sections.forEach(s => obs.observe(s));

// Transparent topbar with white text while it sits over the intro photo
const topbar = document.querySelector('.topbar');
const introSection = document.getElementById('intro');
function syncTopbarOverIntro() {
  const overIntro = introSection.getBoundingClientRect().bottom > topbar.offsetHeight;
  topbar.classList.toggle('topbar--over-intro', overIntro);
}
scroller.addEventListener('scroll', syncTopbarOverIntro, { passive: true });
window.addEventListener('resize', syncTopbarOverIntro);
syncTopbarOverIntro();
