/* MENU */
let header = document.querySelector('.header');
let burger = document.querySelector('.burger');
let menu = document.querySelector('.menu');

function otevriMenu(otevrit) {
  if (otevrit) {
    header.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Zavřít menu');
  } else {
    header.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Otevřít menu');
  }
}

burger.onclick = function () {
  otevriMenu(!header.classList.contains('open'));
};

let menuLinks = document.querySelectorAll('.menu a');
for (let i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener('click', function () {
    otevriMenu(false);
  });
}

document.addEventListener('keydown', function (e) {
  if (e.key == 'Escape' && header.classList.contains('open')) {
    otevriMenu(false);
    burger.focus();
  }
});


/* ZVYRAZNENI MENU */
function zvyrazniMenu(kotva) {
  let stranka = location.pathname.split('/').pop();
  if (stranka == '') {
    stranka = 'index.html';
  }

  let aktivni = null;
  for (let i = 0; i < menuLinks.length; i++) {
    let casti = menuLinks[i].getAttribute('href').split('#');
    let soubor = casti[0];
    let odkazKotva = '';
    if (casti[1]) {
      odkazKotva = '#' + casti[1];
    }
    if (soubor != stranka) continue;

    if (odkazKotva == kotva) {
      aktivni = menuLinks[i];
    } else if (odkazKotva == '' && aktivni == null) {
      aktivni = menuLinks[i];
    }
  }

  for (let i = 0; i < menuLinks.length; i++) {
    menuLinks[i].classList.remove('active');
    menuLinks[i].removeAttribute('aria-current');
  }
  if (aktivni) {
    aktivni.classList.add('active');
    aktivni.setAttribute('aria-current', 'page');
  }
}

zvyrazniMenu(location.hash);

window.addEventListener('hashchange', function () {
  zvyrazniMenu(location.hash);
});

/* PRAKTICKE INFO PRI SCROLLOVANI */
let sekceInfo = document.getElementById('info');
if (sekceInfo) {
  window.addEventListener('scroll', function () {
    let horni = sekceInfo.getBoundingClientRect().top;
    if (horni < window.innerHeight / 2) {
      zvyrazniMenu('#info');
    } else {
      zvyrazniMenu('');
    }
  });
}


/* NACTENI DAT */
function nactiData() {
  return fetch('data.json').then(function (odpoved) {
    return odpoved.json();
  });
}

function chybaDat() {
  return '<li class="zprava">Data se nepodařilo načíst. Spusť web přes Live Server.</li>';
}

/* FOTKA PODLE NAZVU KARTY
   fotka se jmenuje stejne jako karta, napr. "Mňága a Žďorp" -> images/mnaga-a-zdorp.jpg
   kdyz fotka chybi, zustane videt barevny prechod */
function fotka(nazev, lazy = false) {
  let soubor = nazev.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  soubor = soubor.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return '<img class="foto" src="images/' + soubor + '.jpg" alt=""' + (lazy ? ' loading="lazy"' : '') + ' onerror="this.remove()">';
}


function nazevVina(vino) {
  const odruda = (vino.odruda || '').trim();
  if (!odruda || vino.nazev.toLowerCase().includes(odruda.toLowerCase())) {
    return vino.nazev;
  }
  return vino.nazev + ' (' + odruda + ')';
}

/* KOTVY NA STRANCE (ucinkujici, degustace)
   stranka se nejdriv prekresli (detail) a az potom se na misto doskroluje */
function nastavKotvy(ukaz) {
  document.addEventListener('click', function (e) {
    let odkaz = e.target.closest('a[href^="#"]');
    if (odkaz == null || odkaz.classList.contains('skip-link')) return;
    e.preventDefault();
    let kotva = odkaz.getAttribute('href');
    if (location.hash != kotva) {
      history.pushState(null, '', kotva);
    }
    ukaz();
  });
  window.addEventListener('popstate', function () {
    ukaz();
    const sekce = document.getElementById('detail');
    if (!sekce || sekce.hidden) return;

    // Prohlizec muze po popstate obnovit pozici ulozenou uprostred seznamu.
    // Pri navratu na detail jej zarovname az pred dalsim vykreslenim.
    const nadpis = document.getElementById('detail-nadpis');
    requestAnimationFrame(function () {
      if (!nadpis || !nadpis.isConnected || sekce.hidden) return;
      nadpis.focus({ preventScroll: true });
      sekce.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  });
}

function skocNaKotvu() {
  if (location.hash == '') return;
  let cil = document.getElementById(location.hash.replace('#', ''));
  if (cil) {
    cil.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
}


/* ULOZENI FILTRU */
function ulozStav(klic, stav) {
  try {
    localStorage.setItem(klic, JSON.stringify(stav));
  } catch (e) {
    /* ukladani muze byt vypnute */
  }
}

function nactiStav(klic) {
  try {
    let stav = JSON.parse(localStorage.getItem(klic));
    if (stav != null && typeof stav == 'object') return stav;
  } catch (e) {
    /* poskozeny zaznam */
  }
  return {};
}

/* nastavi select jen na hodnotu, ktera v nem opravdu je */
function nastavVyber(select, hodnota) {
  for (let i = 0; i < select.options.length; i++) {
    if (select.options[i].value == hodnota) {
      select.value = hodnota;
    }
  }
}

/* HLEDANI PODLE ID */
function najdi(seznam, id) {
  for (let i = 0; i < seznam.length; i++) {
    if (seznam[i].id == id) {
      return seznam[i];
    }
  }
  return null;
}


/* DATUM */
let zkratkyDnu = ['Ne', 'Po', 'Út', 'St', 'Čt', 'Pá', 'So'];

function hezkyDen(datum) {
  let d = new Date(datum + 'T12:00');
  return zkratkyDnu[d.getDay()] + ' ' + d.getDate() + '. ' + (d.getMonth() + 1) + '.';
}

/* RAZENI AKCI */
function seradAkce(akce) {
  akce.sort(function (a, b) {
    let prvni = a.den + a.zacatek + a.scenaId;
    let druha = b.den + b.zacatek + b.scenaId;
    if (prvni < druha) return -1;
    if (prvni > druha) return 1;
    return 0;
  });
  return akce;
}


/* MUJ PROGRAM */
function nactiMujProgram() {
  try {
    const ulozeno = localStorage.getItem('mujProgram');
    if (ulozeno == null) return [];
    const seznam = JSON.parse(ulozeno);
    // Vracime pouze jednoznacne identifikatory, aby se nezobrazovaly duplicity.
    if (!Array.isArray(seznam)) return [];
    return [...new Set(seznam.filter(id => typeof id === 'string'))];
  } catch (chyba) {
    // Pri poskozenem zaznamu nebo nedostupnem ulozisti zustane aplikace funkcni.
    return [];
  }
}

function ulozMujProgram(seznam) {
  try {
    localStorage.setItem('mujProgram', JSON.stringify([...new Set(seznam)]));
  } catch (chyba) {
    // Prohlizec muze ukladani omezit, napr. v soukromem rezimu.
  }
  ukazPocet();
}

function jeVProgramu(id) {
  return nactiMujProgram().includes(id);
}

function prepniVProgramu(id) {
  let seznam = nactiMujProgram();
  let index = seznam.indexOf(id);
  if (index == -1) {
    seznam.push(id);
  } else {
    seznam.splice(index, 1);
  }
  ulozMujProgram(seznam);
}


/* POCET V MENU */
function ukazPocet() {
  let pocet = nactiMujProgram().length;
  let odznaky = document.querySelectorAll('.pocet-programu');
  for (let i = 0; i < odznaky.length; i++) {
    odznaky[i].querySelector('.pocet-cislo').textContent = pocet;
    if (pocet > 0) {
      odznaky[i].classList.add('plny');
      odznaky[i].querySelector('img').src = 'images/icons/heart-white.svg';
    } else {
      odznaky[i].classList.remove('plny');
      odznaky[i].querySelector('img').src = 'images/icons/heart.svg';
    }
  }
}

ukazPocet();

window.addEventListener('storage', function (e) {
  if (e.key !== null && e.key !== 'mujProgram') return;
  ukazPocet();
  nastavSrdicka();
});


/* SRDICKA */
function prekresliSrdicko(tlacitko) {
  let img = tlacitko.querySelector('img');
  let text = tlacitko.querySelector('span');
  let ulozeno = jeVProgramu(tlacitko.dataset.id);

  if (ulozeno) {
    tlacitko.classList.add('aktivni');
    img.src = 'images/icons/heart-white.svg';
  } else {
    tlacitko.classList.remove('aktivni');
    img.src = 'images/icons/heart.svg';
  }

  if (text) text.textContent = ulozeno ? 'V mém programu' : 'Do mého programu';
  tlacitko.setAttribute('aria-pressed', String(ulozeno));
}

function nastavSrdicka(poZmene) {
  let srdicka = document.querySelectorAll('.heart');
  for (let i = 0; i < srdicka.length; i++) {
    prekresliSrdicko(srdicka[i]);
    srdicka[i].onclick = function () {
      prepniVProgramu(this.dataset.id);
      let stejna = document.querySelectorAll('.heart[data-id="' + this.dataset.id + '"]');
      for (let j = 0; j < stejna.length; j++) {
        prekresliSrdicko(stejna[j]);
      }
      if (typeof poZmene === 'function') poZmene(this.dataset.id);
    };
  }
}


/* KARTA AKCE */
function htmlAkce(data, akce, tlacitko) {
  let scena = najdi(data.sceny, akce.scenaId);
  let odkazSceny = '<a href="sceny.html#' + scena.id + '">' + scena.nazev + '</a>';
  let html = '';

  if (akce.typ == 'koncert') {
    html += '<li class="akce">';
  } else {
    html += '<li class="akce degustace">';
  }

  html += '<div class="akce-cas"><span>' + hezkyDen(akce.den) + '</span>';
  html += '<strong><time datetime="' + akce.den + 'T' + akce.zacatek + '">' + akce.zacatek + '</time></strong>';
  html += '<span>do ' + akce.konec + '</span></div>';
  html += '<div class="akce-text">';

  let ucinkujici = [];
  for (let i = 0; i < akce.ucinkujiciIds.length; i++) {
    let u = najdi(data.ucinkujici, akce.ucinkujiciIds[i]);
    ucinkujici.push('<a href="ucinkujici.html#' + u.id + '">' + u.nazev + '</a> (' + u.zanr + ')');
  }

  if (akce.typ == 'koncert') {
    html += '<span class="label label-red">Koncert</span>';
    let nazev = akce.nazev.replace('Koncert: ', '');
    let interpret = akce.ucinkujiciIds.length == 1 ? najdi(data.ucinkujici, akce.ucinkujiciIds[0]) : null;
    html += '<h3>' + (interpret ? '<a href="ucinkujici.html#' + interpret.id + '">' + nazev + '</a>' : nazev) + '</h3>';
    html += '<p>' + odkazSceny + ' · ' + ucinkujici.join(', ') + '</p>';
  } else {
    let parovani = najdi(data.parovani, akce.parovaniId);
    let region = najdi(data.regiony, parovani.regionId);
    let vino = najdi(data.vina, parovani.vinoId);
    let syr = najdi(data.syry, parovani.syrId);
    html += '<span class="label label-gold">Degustace</span>';
    html += '<h3><a href="degustace.html#region-' + region.id + '">' + region.nazev + '</a> (' + region.zeme + ')</h3>';
    html += '<p>' + vino.nazev + ' + ' + syr.nazev + '</p>';
    html += '<p>' + odkazSceny + ' · hraje ' + ucinkujici.join(', ') + '</p>';
  }
  html += '</div>';

  html += '<button type="button" class="heart heart-text" data-id="' + akce.id + '" aria-pressed="false"><img src="images/icons/heart.svg" alt=""><span>Do mého programu</span></button>';

  html += '</li>';
  return html;
}
