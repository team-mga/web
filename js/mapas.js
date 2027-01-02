const cards = document.querySelector('#cards');
const search = document.querySelector('#search');
const onlyRotation = document.querySelector('#rotation');
const viewer = document.querySelector('dialog');
const photo = viewer.querySelector('img');
const path = name => `assets/images/mapas/${name}.webp`;

function openMap(name) {
  document.querySelector('#mapName').textContent = mapNames[name];
  photo.src = path(name);
  photo.alt = mapNames[name];
  viewer.showModal();
}

for (const name of catalog) {
  const card = document.createElement('button');
  card.className = 'map-card';
  card.dataset.name = name;
  const image = new Image();
  image.loading = 'lazy';
  image.alt = '';
  image.src = path(name);
  card.append(image);
  card.addEventListener('click', () => openMap(name));
  const caption = document.createElement('strong');
  caption.textContent = mapNames[name];
  card.title = name;
  card.append(caption);
  cards.append(card);
}
function filterMaps() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const card of cards.children) {
    const name = card.dataset.name;
    const matches = mapNames[name].toLowerCase().includes(query) || name.includes(query.replaceAll(' ', '_'));
    card.hidden = !matches || (onlyRotation.checked && !rotation.includes(name));
    if (!card.hidden) count++;
  }
  document.querySelector('#count').textContent = count ? `${count} de ${catalog.length} mapas` : 'No se encontraron mapas';
}
search.addEventListener('input', filterMaps);
onlyRotation.addEventListener('change', filterMaps);
viewer.querySelector('button').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
filterMaps();
const selected = location.hash.slice(1);
if (catalog.includes(selected)) openMap(selected);
