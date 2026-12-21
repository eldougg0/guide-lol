/* LoL Anything : page d'accueil (#accueil) et écran de choix du Lore (#lore-choix).
   Réutilise les écrans existants : la sélection du champion (fenêtre du guide), les guides et le Lore.
   #guides et #lore-champions affichent l'écran d'accueil ou de choix avec la sélection ouverte par-dessus,
   pour que le bouton retour du navigateur ramène de la sélection vers l'écran d'où l'on vient. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  // écran affiché pour chaque adresse, et parcours de la sélection du champion
  const ROUTES = { accueil: ['accueil'], 'lore-choix': ['lore-choix'], guides: ['accueil', 'guide'], 'lore-champions': ['lore-choix', 'lore'] };
  const FONDS = ['Ahri', 'Jinx', 'Garen', 'Yasuo', 'Lux', 'Thresh', 'Ezreal', 'Aatrox', 'Viego', 'Kaisa', 'Ashe', 'Ekko', 'Senna', 'Darius'];
  const CREST = document.querySelector('.crest svg')?.outerHTML.replace(/id="crest(G|H)"/g, 'id="acCrest$1"').replace(/url\(#crest(G|H)\)/g, 'url(#acCrest$1)').replace('<svg ', '<svg class="ac-crest" ') || '';
  let screen = '', timer = 0, interne = false;

  const card = (href, img, kick, title, text, go) => `<a class="ac-card" href="${href}"><span class="ac-img" style="background-image:url('${img}')"></span>
    <span class="ac-kick">${kick}</span><h2>${title}</h2><p>${text}</p><span class="hx ac-go"><span>${go}</span></span></a>`;

  function fond() {
    const order = FONDS.slice().sort(() => Math.random() - .5);
    const sparks = reduce.matches ? '' : Array.from({ length: 16 }, () => `<i style="left:${(Math.random() * 100).toFixed(1)}%;animation-delay:${(Math.random() * 9).toFixed(1)}s;animation-duration:${(7 + Math.random() * 6).toFixed(1)}s"></i>`).join('');
    return { order, html: `<div class="ac-bg"><img alt="" src="img/splash/${order[0]}_0.jpg" class="on"><img alt=""></div><div class="ac-veil"></div><div class="ac-sparks" aria-hidden="true">${sparks}</div>` };
  }
  function tourner(order) {
    clearInterval(timer);
    if (reduce.matches) return;
    let i = 0;
    timer = setInterval(() => {
      const imgs = document.querySelectorAll('#accueil .ac-bg img'); if (imgs.length < 2 || document.hidden) return;
      i = (i + 1) % order.length;
      const next = imgs[0].classList.contains('on') ? imgs[1] : imgs[0], cur = next === imgs[0] ? imgs[1] : imgs[0];
      next.onload = () => { next.classList.add('on'); cur.classList.remove('on'); };
      next.src = `img/splash/${order[i]}_0.jpg`;
    }, 8000);
  }

  function render(name) {
    const f = fond();
    const head = `<header class="ac-head">${CREST}<h1 class="ac-title">${name === 'accueil' ? 'LoL Anything' : 'Le Lore'}</h1><p class="ac-sub">${name === 'accueil' ? 'Guides et lore de League of Legends' : 'Que veux-tu découvrir ?'}</p></header>`;
    const cards = name === 'accueil'
      ? card('#guides', 'img/splash/Jinx_0.jpg', 'Jouer', 'Guides techniques', 'Apprendre à jouer chaque champion dans chaque rôle.', 'Choisir un champion') +
        card('#lore-choix', 'img/lore/runeterra.webp', 'Découvrir', 'Lore', "Découvrir l'histoire des champions et de Runeterra.", 'Explorer le Lore')
      : card('#lore-champions', 'img/splash/Ahri_0.jpg', 'Les héros', 'Lore des champions', "L'histoire, les liens et les secrets d'un champion.", 'Choisir un champion') +
        card('#/lore', 'img/lore/runeterra.webp', 'Le monde', 'Lore de Runeterra', 'Les régions, les factions, la chronologie et la carte du monde.', 'Explorer Runeterra');
    const back = name === 'lore-choix' ? '<a class="hx sm ac-back" href="#accueil"><span>Accueil</span></a>' : '';
    $('accueil').innerHTML = `<section class="ac${reduce.matches ? '' : ' in'}" aria-label="${name === 'accueil' ? 'Accueil' : 'Choix du Lore'}">${f.html}${back}${head}<div class="ac-cards">${cards}</div></section>`;
    document.title = name === 'accueil' ? 'LoL Anything' : 'Le Lore · LoL Anything';
    tourner(f.order);
  }

  // La fenêtre de sélection du guide est prête quand le premier champion est chargé
  const pret = () => new Promise(res => { const t0 = Date.now(); (function w() { if (window.GuideApp?.openPicker && $('pickName')?.textContent !== 'Choisir') res(true); else if (Date.now() - t0 > 15000) res(false); else setTimeout(w, 50); })(); });
  async function ouvrirSelection(parcours) {
    if (!await pret()) return;
    if (location.hash.slice(1) !== (parcours === 'lore' ? 'lore-champions' : 'guides')) return;
    document.body.classList.toggle('accueil-lore', parcours === 'lore');
    window.GuideApp.openPicker({
      onPick: (id, role) => {
        document.body.classList.remove('accueil-lore');
        if (parcours === 'lore') location.replace(`#/lore/champion/${encodeURIComponent(id)}`);
        else { location.replace('#top'); window.GuideApp.pick(id, role); }
      },
      // ✕ ou Échap : on revient à l'écran précédent
      onClose: () => { document.body.classList.remove('accueil-lore'); if (interne) history.back(); else location.replace(parcours === 'lore' ? '#lore-choix' : '#accueil'); }
    });
  }

  function route() {
    const h = location.hash.slice(1), r = ROUTES[h];
    if (!r) {
      if (document.body.classList.contains('accueil-mode')) { document.body.classList.remove('accueil-mode', 'accueil-lore'); $('accueil').hidden = true; $('accueil').innerHTML = ''; screen = ''; clearInterval(timer); }
      return;
    }
    document.body.classList.add('accueil-mode'); $('accueil').hidden = false;
    if (screen !== r[0]) { render(r[0]); screen = r[0]; scrollTo(0, 0); }
    if (r[1]) ouvrirSelection(r[1]);
    else if (window.GuideApp?.closePicker) { document.body.classList.remove('accueil-lore'); window.GuideApp.closePicker(); }
  }

  if (!location.hash) history.replaceState(null, '', '#accueil');
  addEventListener('hashchange', () => { interne = true; route(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', route); else route();
})();
