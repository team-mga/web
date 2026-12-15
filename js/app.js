const maps = ['mp_4t4scrap','mp_rats_sansa_room','mp_efa_lake','mp_little_residence','mp_shipmentx2','mp_uber','mp_uprise','mp_vovel','mp_asylum','mp_bank','mp_bo2paintball','mp_cellblocks','mp_decoy_day'];
const admins = ['Alpha','Atbirra','Col. Kurtz','RCparana'];
const moderators = ['Micho','Saurido','WiS_K4:)'];
const members = ['Alpha','Aquiles Báez Zabala','Atbirra','Col. Kurtz','DJ M4nk-0','Fabiannn','Fénix','Hoor','Mapuche','Micho','Monomario','Nacho','Pantera','R2Fly','RCparana','Saurido','Sin Piedad','thebestsong','Viejo Choto','WiS_K4:)','Zhivago'];

document.querySelector('#mapList').innerHTML = maps.map(m => `<div>${m}</div>`).join('');
document.querySelector('#adminList').innerHTML = admins.map(n => `<div>${n}</div>`).join('');
document.querySelector('#modList').innerHTML = moderators.map(n => `<div>${n}</div>`).join('');
document.querySelector('#memberList').innerHTML = members.map(n => `<div>${n}</div>`).join('');

function toast(msg){
  const el=document.querySelector('#toast');
  el.textContent=msg; el.classList.add('show');
  clearTimeout(window.__toastTimer); window.__toastTimer=setTimeout(()=>el.classList.remove('show'),1800);
}
async function copyIP(serverIP){
  try{ await navigator.clipboard.writeText(serverIP); toast('IP copiada: '+serverIP); }
  catch{ toast('IP: '+serverIP); }
};
function connectServer(serverIP, serverName){
  copyIP(serverIP);
  setTimeout(()=>toast(serverName+': /connect '+serverIP),250);
};

const serverAddress = document.querySelector('#servidor [data-server-ip]').textContent.trim();

document.querySelectorAll('[data-server-action]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.serverAction === 'copy') copyIP(serverAddress);
    else connectServer(serverAddress, '|MGA| S&D');
  });
});

const trackerWidget = document.querySelector('#gameTrackerWidget');
const visitCounter = document.querySelector('#visitCounter strong');

if (visitCounter && location.protocol !== 'file:') {
  const counterUrl = location.hostname === 'team-mga.com'
    ? 'https://team-mga.net/contador.php'
    : 'contador.php';
  fetch(counterUrl, { cache: 'no-store' })
    .then(response => {
      if (!response.ok) throw new Error('Contador no disponible');
      return response.text();
    })
    .then(value => {
      const count = value.trim();
      if (/^\d+$/.test(count)) {
        visitCounter.textContent = `${Number(count).toLocaleString('es-UY')} Visitas`;
      }
    })
    .catch(() => {});
}
trackerWidget.src = `https://cache.gametracker.com/components/html0/?host=${encodeURIComponent(serverAddress)}&bgColor=11120e&fontColor=d9d5c8&titleBgColor=151710&titleColor=a0ad60&borderColor=454333&linkColor=b4893d&borderLinkColor=3b3a2b&showMap=1&currentPlayersHeight=200&showCurrPlayers=1&topPlayersHeight=130&showTopPlayers=1&showBlogs=0&width=250`;

const menuBtn=document.querySelector('#menuBtn');
const sidebar=document.querySelector('#sidebar');
menuBtn.addEventListener('click',()=>sidebar.classList.toggle('open'));
document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>{
  document.querySelectorAll('.main-nav a').forEach(x=>x.classList.remove('active'));
  a.classList.add('active');
  sidebar.classList.remove('open');
}));


document.querySelectorAll('.gallery-grid figure img, .cod4-amigos-section figure img').forEach(image => {
  const link = document.createElement('a');
  link.href = image.src;
  link.target = '_blank';
  link.rel = 'noopener';
  link.className = 'image-link';
  link.setAttribute('aria-label', `${image.alt} (abre en otra pestaña)`);
  image.replaceWith(link);
  link.append(image);
});
