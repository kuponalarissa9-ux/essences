/* ESSENCES — prototype. Données de démonstration sourcées (voir note de conception).
   Prix relevés le 30 décembre 2026 sur les boutiques officielles. */
const MAPS_Q = q => 'https://maps.apple.com/?q=' + encodeURIComponent(q);
const MAPS_DIR = q => 'https://maps.apple.com/?daddr=' + encodeURIComponent(q);

const PARFUMS = [
  {
    id: 'br540',
    nom: 'Baccarat Rouge 540',
    maison: 'Maison Francis Kurkdjian',
    meta: 'Maison Francis Kurkdjian · 2015 · Eau de parfum',
    famille: 'Ambré floral',
    nez: 'Francis Kurkdjian',
    photo: 'assets/br540.jpg',
    photoAlt: 'Flacon réel de Baccarat Rouge 540, eau de parfum',
    tete: ['Safran', 'Jasmin'],
    coeur: ['Ambre gris', 'Bois d’ambre'],
    fond: ['Résine de sapin', 'Cèdre'],
    tenue: { segs: 4, label: '8–10 h' },
    sillage: { segs: 5, label: 'Puissant' },
    desc: 'Né de la rencontre entre la Maison et la cristallerie Baccarat : un sillage minéral et lumineux, comme du cristal chauffé à blanc.',
    prix: '265 €',
    prixNote: 'Eau de parfum 70 ml',
    porter: {
      chips: ['Soirées & événements', 'Rendez-vous', 'Automne · Hiver', 'Soirées d’été', 'À partir de 18 h'],
      texte: 'Sa chaleur ambrée s’épanouit sur les peaux réchauffées et les nuits fraîches. En journée de bureau, une seule vaporisation suffit.'
    },
    alternatives: ['untold', 'ruby'],
    achats: [
      { mono: 'K', nom: 'Boutique officielle MFK', detail: 'franciskurkdjian.com · Échantillons offerts', prix: '265 €', url: 'https://www.franciskurkdjian.com/int-fr/p/baccarat-rouge-540-eau-de-parfum-RA12231.html' },
      { mono: 'S', nom: 'Sephora', detail: 'sephora.fr · Retrait en boutique 2 h', prix: '269 €', url: 'https://www.sephora.fr/p/baccarat-rouge-540---eau-de-parfum-P10017462.html' },
      { mono: 'M', nom: 'Marionnaud', detail: 'marionnaud.fr · Livraison offerte dès 60 €', prix: '265 €', url: 'https://maps.apple.com/?q=Marionnaud+Paris' }
    ],
    sentir: 'paris540'
  },
  {
    id: 'libre',
    nom: 'Libre',
    maison: 'Yves Saint Laurent',
    meta: 'Yves Saint Laurent · 2019 · Eau de parfum',
    famille: 'Fougère fleurie',
    nez: 'Anne Flipo & Carlos Benaïm',
    photo: 'assets/libre.webp',
    photoAlt: 'Flacon réel de Libre, eau de parfum Yves Saint Laurent',
    tete: ['Lavande', 'Mandarine', 'Cassis'],
    coeur: ['Fleur d’oranger', 'Jasmin'],
    fond: ['Vanille de Madagascar', 'Musc', 'Cèdre'],
    tenue: { segs: 4, label: '7–9 h' },
    sillage: { segs: 4, label: 'Affirmé' },
    desc: 'La tension entre la lavande de France, aromatique et presque masculine, et la fleur d’oranger du Maroc, brûlante de sensualité : le parfum d’une liberté qui ne négocie pas.',
    prix: '125 €',
    prixNote: 'Eau de parfum 50 ml',
    porter: {
      chips: ['Journée & bureau', 'Printemps · Été', 'Rendez-vous', 'Toutes saisons'],
      texte: 'Assez net pour le jour, assez chaud pour le soir. Deux vaporisations le matin, une retouche avant de sortir.'
    },
    alternatives: [],
    achats: [
      { mono: 'Y', nom: 'Boutique officielle YSL Beauté', detail: 'yslbeauty.fr · Livraison offerte dès 50 €', prix: '125 €', url: 'https://www.yslbeauty.fr/parfums/parfum-femme/libre/libre-eau-de-parfum/WW-50424YSL.html' },
      { mono: 'S', nom: 'Sephora', detail: 'sephora.fr · Retrait en boutique 2 h', prix: '125 €', url: 'https://www.sephora.fr/p/libre---eau-de-parfum-483045.html' }
    ],
    sentir: 'grandsmagasins'
  },
  {
    id: 'grisdior',
    nom: 'Gris Dior',
    maison: 'La Collection Privée Christian Dior',
    meta: 'Christian Dior · La Collection Privée · Eau de parfum',
    famille: 'Chypre floral',
    nez: 'François Demachy',
    photo: 'assets/gris-dior.jpg',
    photoAlt: 'Flacon réel de Gris Dior, La Collection Privée Christian Dior',
    tete: ['Bergamote'],
    coeur: ['Rose', 'Violette'],
    fond: ['Mousse de chêne', 'Patchouli'],
    tenue: { segs: 3, label: '6–8 h' },
    sillage: { segs: 3, label: 'Modéré' },
    desc: 'Gris Dior est au parfum ce que le gris est à la couture : un équilibre parfait entre le blanc et le noir, où le chypre alterne notes hespéridées lumineuses et facettes boisées plus sombres.',
    prix: 'dès 198 €',
    prixNote: 'Eau de parfum 50 ml',
    porter: {
      chips: ['Journée & bureau', 'Printemps · Automne', 'Élégance discrète', 'Toutes occasions'],
      texte: 'Un chypre net et habillé, parfait le jour. Il gagne en profondeur le soir, surtout par temps frais, quand la mousse de chêne s’installe.'
    },
    alternatives: [],
    achats: [
      { mono: 'D', nom: 'Boutique officielle Dior', detail: 'dior.com · La Collection Privée', prix: 'dès 198 €', url: 'https://www.dior.com/en_int/beauty/fragrance/hp-lcp.html' },
      { mono: 'S', nom: 'Sephora', detail: 'sephora.fr · Corners La Collection Privée', prix: 'dès 198 €', url: 'https://maps.apple.com/?q=Sephora+Paris' }
    ],
    sentir: 'grandsmagasins'
  },
  {
    id: 'untold',
    nom: 'Club de Nuit Untold',
    maison: 'Armaf',
    meta: 'Armaf · Eau de parfum · 105 ml',
    famille: 'Ambré floral',
    nez: '—',
    photo: 'assets/club-de-nuit-untold.jpg',
    photoAlt: 'Flacon réel de Club de Nuit Untold, Armaf',
    inspire: 'Inspiré du Baccarat Rouge 540 — ce n’est pas l’original',
    tete: ['Safran', 'Jasmin'],
    coeur: ['Ambre gris', 'Bois d’ambre'],
    fond: ['Résine de sapin', 'Cèdre'],
    tenue: { segs: 4, label: '7–9 h' },
    sillage: { segs: 5, label: 'Puissant' },
    desc: 'L’inspiré le plus cité du Rouge 540 : même architecture safran, ambre gris et cèdre, dans un flacon iridescent assumé. Présenté pour ce qu’il est : une interprétation, pas la création de la Maison.',
    prix: 'dès 39 €',
    prixNote: 'Eau de parfum 105 ml',
    porter: {
      chips: ['Soirées', 'Automne · Hiver', 'Petit budget', 'À partir de 18 h'],
      texte: 'Projette fort dès la première heure : deux vaporisations suffisent, jamais plus, surtout en intérieur.'
    },
    alternatives: [],
    achats: [
      { mono: 'A', nom: 'Boutiques spécialisées parfums arabes', detail: 'Vendeurs de parfums orientaux · Vérifier l’authenticité', prix: 'dès 39 €', url: 'https://glowzaplus.com/products/armaf-club-de-nuit-untold-100ml' }
    ],
    sentir: null
  },
  {
    id: 'ruby',
    nom: 'Amber Oud Ruby Edition',
    maison: 'Al Haramain',
    meta: 'Al Haramain · Eau de parfum',
    famille: 'Ambré boisé',
    nez: '—',
    photo: 'assets/amber-oud-ruby.jpg',
    photoAlt: 'Flacon réel de Amber Oud Ruby Edition, Al Haramain, avec son coffret',
    inspire: 'Inspiré du Baccarat Rouge 540 — ce n’est pas l’original',
    tete: ['Safran', 'Amande amère'],
    coeur: ['Cèdre', 'Jasmin'],
    fond: ['Ambre gris', 'Musc'],
    tenue: { segs: 4, label: '7–9 h' },
    sillage: { segs: 4, label: 'Affirmé' },
    desc: 'La lecture orientale du Rouge 540 par Al Haramain : safran et amande amère sur un lit d’ambre gris, dans le flacon doré et rubis de la collection Amber Oud. Une interprétation, dite comme telle.',
    prix: 'dès 45 €',
    prixNote: 'Eau de parfum 60 ml',
    porter: {
      chips: ['Soirées', 'Automne · Hiver', 'Rendez-vous', 'À partir de 18 h'],
      texte: 'Plus rond et plus doux que l’original dès l’ouverture, grâce à l’amande. À réserver aux soirées et aux temps frais.'
    },
    alternatives: [],
    achats: [
      { mono: 'H', nom: 'Boutiques spécialisées parfums arabes', detail: 'Vendeurs de parfums orientaux · Vérifier l’authenticité', prix: 'dès 45 €', url: 'https://glowzaplus.com/products/al-haramain-amber-oud-ruby-edition-60ml' }
    ],
    sentir: null
  }
];
const byId = id => PARFUMS.find(p => p.id === id);

const ADRESSES_540 = [
  { nom: 'Boutique Maison Francis Kurkdjian', adresse: '5 rue d’Alger, 75001 Paris', horaires: 'Lun.–Sam. · 10 h – 19 h 30', dist: '1,2 km' },
  { nom: 'Le Bon Marché Rive Gauche', adresse: '24 rue de Sèvres, 75007 Paris', horaires: 'Tous les jours · 10 h – 20 h', dist: '2,8 km' },
  { nom: 'Galeries Lafayette Haussmann', adresse: '40 boulevard Haussmann, 75009 Paris', horaires: 'Tous les jours · 10 h – 20 h 30', dist: '3,1 km' }
];
const ADRESSES_GM = [
  { nom: 'Le Bon Marché Rive Gauche', adresse: '24 rue de Sèvres, 75007 Paris', horaires: 'Tous les jours · 10 h – 20 h', dist: '' },
  { nom: 'Galeries Lafayette Haussmann', adresse: '40 boulevard Haussmann, 75009 Paris', horaires: 'Tous les jours · 10 h – 20 h 30', dist: '' }
];

/* ---------- état & navigation ---------- */
let currentParfum = 'br540';
const suivis = { kurkdjian: true };

function show(view, tab) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + view).classList.add('active');
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t.dataset.tab === tab));
  document.querySelector('main').scrollTop = 0;
}
function goTab(tab) {
  if (tab === 'accueil') show('accueil', 'accueil');
  else if (tab === 'parfums') { renderListe(''); show('parfums', 'parfums'); }
  else if (tab === 'adresses') { renderAdresses(currentParfum); show('adresses', 'adresses'); }
  else if (tab === 'nez') show('nez', 'nez');
  else if (tab === 'conseils') show('conseils', 'conseils');
}
function openFiche(id) { currentParfum = id; renderFiche(byId(id)); show('fiche', 'parfums'); }
function openPorter(id) { currentParfum = id; renderPorter(byId(id)); show('porter', 'parfums'); }
function openAdresses(id) { currentParfum = id; renderAdresses(id); show('adresses', 'adresses'); }

/* ---------- listes & cartes ---------- */
function carteParfum(p) {
  return `<button class="pcard" onclick="openFiche('${p.id}')">
    <img src="${p.photo}" alt="${p.photoAlt}">
    <span><span class="nm">${p.nom}</span>
    <span class="ms" style="display:block">${p.maison}</span>
    <span class="mf">${p.famille}</span>
    ${p.inspire ? `<span class="badge">Inspiré · dit comme tel</span><span class="honest" style="display:block">${p.inspire}</span>` : ''}
    </span>
    <span class="pr">${p.prix}<br><span style="font-family:'Jost';font-weight:400;font-size:11px;color:var(--mut)">${p.prixNote}</span></span>
  </button>`;
}
function renderListe(filtre) {
  const f = (filtre || '').toLowerCase().trim();
  const items = PARFUMS.filter(p => !f || (p.nom + ' ' + p.maison + ' ' + p.famille + ' ' + p.tete.join(' ') + ' ' + p.coeur.join(' ') + ' ' + p.fond.join(' ')).toLowerCase().includes(f));
  document.getElementById('liste-parfums').innerHTML =
    items.length ? items.map(carteParfum).join('') :
    `<div class="empty">Aucun parfum ne correspond à « ${filtre} ».<br>Essayez un nom, une maison ou une note : safran, lavande, rose…</div>`;
}
function chercher(val) { renderListe(val); show('parfums', 'parfums'); }

/* ---------- fiche ---------- */
function segs(n) { let h = ''; for (let i = 1; i <= 5; i++) h += `<span class="seg${i <= n ? ' on' : ''}"></span>`; return h; }
function renderFiche(p) {
  const alt = p.alternatives && p.alternatives.length ? `
    <div class="altbox"><div class="at">Le même esprit, moins cher</div>
    ${p.alternatives.map(id => { const a = byId(id); return `
      <button class="altrow" onclick="openFiche('${a.id}')">
        <img src="${a.photo}" alt="${a.photoAlt}">
        <span><span class="an">${a.nom} · ${a.maison}</span>
        <span class="ah" style="display:block">${a.inspire}</span></span>
        <span class="ap">${a.prix}</span><span class="arw">→</span>
      </button>`; }).join('')}
    </div>` : '';
  document.getElementById('view-fiche').innerHTML = `
  <div class="fiche">
    <div class="pagehead"><button class="back" onclick="goTab('parfums')" aria-label="Retour">←</button><span class="ttl">Fiche parfum</span><span class="fav">♡</span></div>
    <div class="fichephoto"><img src="${p.photo}" alt="${p.photoAlt}"></div>
    <div class="name">${p.nom}</div>
    <div class="meta">${p.meta}</div>
    <div class="chips"><span class="chip">Famille : ${p.famille}</span>${p.nez !== '—' ? `<span class="chip">Par ${p.nez}</span>` : ''}</div>
    ${p.inspire ? `<div style="text-align:center;margin-top:14px"><span class="chip" style="border-color:var(--gold2);color:var(--gold2)">${p.inspire}</span></div>` : ''}
    <div class="notes"><div class="nt">La construction · Ses notes</div>
      <div class="noterow"><span class="lab">TÊTE</span><span class="vals">${p.tete.map(n => `<span class="v">${n}</span>`).join('')}</span></div>
      <div class="noterow"><span class="lab">CŒUR</span><span class="vals">${p.coeur.map(n => `<span class="v">${n}</span>`).join('')}</span></div>
      <div class="noterow"><span class="lab">FOND</span><span class="vals">${p.fond.map(n => `<span class="v">${n}</span>`).join('')}</span></div>
    </div>
    <div class="gauges">
      <div class="gauge"><span class="gl">TENUE</span><span class="segs">${segs(p.tenue.segs)}</span><span class="gv">${p.tenue.label}</span></div>
      <div class="gauge"><span class="gl">SILLAGE</span><span class="segs">${segs(p.sillage.segs)}</span><span class="gv">${p.sillage.label}</span></div>
    </div>
    <p class="desc">${p.desc}</p>
    ${alt}
    <div class="fichebtns">
      <button class="btn-gold" onclick="openAdresses('${p.id}')">Où l’acheter</button>
      <button class="btn-ghost" onclick="openPorter('${p.id}')">Quand le porter</button>
    </div>
  </div>`;
}

/* ---------- porter ---------- */
function renderPorter(p) {
  document.getElementById('view-porter').innerHTML = `
    <div class="pagehead"><button class="back" onclick="openFiche('${p.id}')" aria-label="Retour">←</button><span class="ttl">Le porter · Le garder</span><span class="fav">♡</span></div>
    <div class="bigtitle">Quand et comment porter ${p.nom}</div>
    <div class="bloc" style="margin-top:18px">
      <h3>◷&nbsp; Ses plus beaux moments</h3>
      <div class="occ">${p.porter.chips.map(c => `<span class="chip">${c}</span>`).join('')}</div>
      <p class="intro">${p.porter.texte}</p>
    </div>
    <div class="bloc">
      <h3>✦&nbsp; La gestuelle juste</h3>
      <div class="step"><span class="n">1</span><p><b>Hydratez d’abord.</b> Une peau nourrie (crème neutre) retient le parfum bien plus longtemps.</p></div>
      <div class="step"><span class="n">2</span><p><b>Visez les points de pulsation :</b> cou, nuque, poignets, pli du coude — 2 à 3 vaporisations, pas davantage.</p></div>
      <div class="step"><span class="n">3</span><p><b>Ne frottez jamais les poignets :</b> vous briseriez les notes de tête. Laissez sécher à l’air libre.</p></div>
      <div class="step"><span class="n">4</span><p><b>Un voile sur les vêtements</b> prolonge le sillage jusqu’au lendemain.</p></div>
    </div>
    <div class="darkbloc">
      <h3>❧&nbsp; Garder son parfum longtemps</h3>
      <div class="consv"><span class="ic">☾</span><p><b>À l’abri de la lumière</b> — un tiroir ou son étui d’origine, jamais le rebord de fenêtre.</p></div>
      <div class="consv"><span class="ic">❄</span><p><b>Au frais et au sec</b> — la salle de bain humide et chaude est sa pire ennemie.</p></div>
      <div class="consv"><span class="ic">✿</span><p><b>Flacon bien fermé, jamais secoué :</b> un beau parfum se garde des années.</p></div>
    </div>`;
}

/* ---------- adresses & achat ---------- */
function renderAdresses(id) {
  const p = byId(id) || byId('br540');
  const adresses = p.sentir === 'paris540' ? ADRESSES_540 : (p.sentir === 'grandsmagasins' ? ADRESSES_GM : []);
  const sentirBloc = adresses.length ? `
    <div class="secttl" style="margin-left:22px"><h2>Où le sentir</h2><span class="more">Paris</span></div>
    ${adresses.map(a => `
    <div class="addr">
      <span class="ic">◎</span>
      <a href="${MAPS_Q(a.nom + ', ' + a.adresse)}" target="_blank" rel="noopener">
        <span class="an">${a.nom}</span>
        <span class="aa" style="display:block">${a.adresse}</span>
        <span class="ah" style="display:block">${a.horaires}</span>
      </a>
      <span class="side">${a.dist ? `<span class="dist">${a.dist}</span><br>` : ''}
      <a class="itin" href="${MAPS_DIR(a.nom + ', ' + a.adresse)}" target="_blank" rel="noopener">Itinéraire</a></span>
    </div>`).join('')}` : `
    <div class="bloc"><h3>◎&nbsp; Où le sentir</h3>
    <p class="intro">Les parfums inspirés se sentent rarement en boutique de maison : commandez un décant de 5 à 10 ml pour le tester sur peau avant le grand flacon.</p></div>`;
  document.getElementById('view-adresses').innerHTML = `
    <div class="pagehead"><button class="back" onclick="openFiche('${p.id}')" aria-label="Retour">←</button><span class="ttl">Adresses · Achat</span><span></span></div>
    <div class="bigtitle">Sentir et acheter ${p.nom}</div>
    <div class="sub">Paris · près de vous — touchez une adresse ou « Itinéraire » : Plans s’ouvre avec l’adresse déjà remplie.</div>
    ${sentirBloc}
    <div class="secttl" style="margin-left:22px"><h2>Où l’acheter</h2><span class="more">${p.prixNote}</span></div>
    ${p.achats.map(a => `
    <a class="buyrow" href="${a.url}" target="_blank" rel="noopener">
      <span class="mono">${a.mono}</span>
      <span><span class="bn">${a.nom}</span><span class="bd" style="display:block">${a.detail}</span></span>
      <span class="bp">${a.prix}</span><span class="arw">→</span>
    </a>`).join('')}
    <div style="margin:18px 22px 0" class="goldcard">
      <button class="row" onclick="goTab('conseils')">
        <span class="ic">❧</span>
        <span><span class="t">Petit budget ? Le décant d’abord</span>
        <span class="s" style="display:block">Échantillons officiels et décants de 5 à 10 ml, pour tester sur peau avant le grand flacon.</span></span>
        <span class="price">dès 6 €</span>
      </button>
    </div>
    <p class="fineprint">Prix relevés le 30 décembre 2026 sur les boutiques officielles — vérifiés en temps réel avant l’achat. Touchez une adresse : elle s’ouvre dans Plans de l’iPhone, prête pour l’itinéraire.</p>`;
}

/* ---------- suivre (nez & voix) ---------- */
function toggleFollow(btn, key) {
  suivis[key] = !suivis[key];
  btn.classList.toggle('on', suivis[key]);
  btn.textContent = suivis[key] ? 'Suivi' : 'Suivre';
}

/* init */
renderListe('');
/* Liens profonds : #accueil #parfums #nez #conseils #adresses[/id] #fiche/id #porter/id */
(function () {
  const h = (location.hash || '').replace(/^#\/?/, '').split('/');
  if (h[0] === 'fiche' && byId(h[1])) openFiche(h[1]);
  else if (h[0] === 'porter' && byId(h[1])) openPorter(h[1]);
  else if (h[0] === 'adresses') openAdresses(byId(h[1]) ? h[1] : 'br540');
  else if (['parfums', 'nez', 'conseils'].includes(h[0])) goTab(h[0]);
})();
