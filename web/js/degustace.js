/* DEGUSTACE A REGIONY */
let data = null;

let filtr = document.getElementById('filtr');
let filtrRegion = document.getElementById('filtr-region');
let filtrDen = document.getElementById('filtr-den');
let regionySeznam = document.getElementById('regiony-seznam');
let karty = document.getElementById('degustace-karty');
let pocet = document.getElementById('pocet');
let detail = document.getElementById('detail');

/* PLACEHOLDER – barvy misto fotek */
let barvyRegionu = ['grad-wine', 'grad-cheese', 'grad-landscape', 'grad-craft'];


/* NACTENI */
nactiData().then(function (d) {
  data = d;
  vypisPerex();
  naplnFiltry();

  obnovFiltr();

  /* parametry z odkazu maji prednost pred ulozenym filtrem */
  let parametry = new URLSearchParams(location.search);
  if (parametry.get('region') || parametry.get('den')) {
    filtrRegion.value = '';
    filtrDen.value = '';
    if (parametry.get('region')) nastavVyber(filtrRegion, parametry.get('region'));
    if (parametry.get('den')) nastavVyber(filtrDen, parametry.get('den'));
    /* parametr z adresy uz nepotrebujeme, dal plati ulozeny filtr */
    history.replaceState(null, '', location.pathname + location.hash);
  }

  vypisRegiony();
  vykresliDegustace();
  ukazDetail();
}).catch(function () {
  regionySeznam.innerHTML = chybaDat();
  karty.innerHTML = chybaDat();
});


/* POMOCNE */
function vsechnyDegustace() {
  let akce = [];
  for (let i = 0; i < data.program.length; i++) {
    if (data.program[i].typ == 'degustace_s_zivou_hudbou') {
      akce.push(data.program[i]);
    }
  }
  return seradAkce(akce);
}

function parovaniRegionu(regionId) {
  for (let i = 0; i < data.parovani.length; i++) {
    if (data.parovani[i].regionId == regionId) return data.parovani[i];
  }
  return null;
}

function regionAkce(akce) {
  let parovani = najdi(data.parovani, akce.parovaniId);
  return najdi(data.regiony, parovani.regionId);
}

function kratkeDatum(datum) {
  let d = new Date(datum + 'T12:00');
  return d.getDate() + '. ' + (d.getMonth() + 1) + '.';
}

function slovoDegustace(n) {
  if (n >= 1 && n <= 4) return 'degustace';
  return 'degustací';
}

function slovoRegion(n) {
  if (n == 1) return 'region';
  if (n >= 2 && n <= 4) return 'regiony';
  return 'regionů';
}


/* PEREX */
function vypisPerex() {
  let pocetRegionu = data.regiony.length;
  let pocetDegustaci = vsechnyDegustace().length;
  document.getElementById('perex').textContent =
    'Objevte ' + pocetRegionu + ' ' + slovoRegion(pocetRegionu) + ' a jejich jedinečné kombinace vín a sýrů. Vyberte si z ' +
    pocetDegustaci + ' ' + slovoDegustace(pocetDegustaci) + ' s živou hudbou.';
}


/* MOZNOSTI FILTRU */
function naplnFiltry() {
  for (let i = 0; i < data.regiony.length; i++) {
    filtrRegion.innerHTML += '<option value="' + data.regiony[i].id + '">' + data.regiony[i].nazev + '</option>';
  }
  for (let i = 0; i < data.dny.length; i++) {
    let den = data.dny[i];
    filtrDen.innerHTML += '<option value="' + den.datum + '">' + hezkyDen(den.datum) + ' – ' + den.nazev.split(' – ')[1] + '</option>';
  }
}

/* ULOZENI FILTRU */
let klicFiltru = 'gurmanfest-filtr-degustace';

function ulozFiltr() {
  ulozStav(klicFiltru, {
    region: filtrRegion.value,
    den: filtrDen.value
  });
}

function obnovFiltr() {
  let stav = nactiStav(klicFiltru);
  nastavVyber(filtrRegion, stav.region);
  nastavVyber(filtrDen, stav.den);
}

/* FILTR */
let zrusit = document.getElementById('zrusit');

filtrRegion.onchange = vykresliDegustace;
filtrDen.onchange = vykresliDegustace;

zrusit.onclick = function () {
  filtrRegion.value = '';
  filtrDen.value = '';
  vykresliDegustace();
  filtrRegion.focus();
};

filtr.onsubmit = function (e) {
  e.preventDefault();
};


/* REGIONY */
function vypisRegiony() {
  let html = '';

  for (let i = 0; i < data.regiony.length; i++) {
    let region = data.regiony[i];
    let parovani = parovaniRegionu(region.id);
    let vino = najdi(data.vina, parovani.vinoId);
    let syr = najdi(data.syry, parovani.syrId);

    html += '<li class="region-karta">';
    html += '<a href="#region-' + region.id + '" class="tile ' + barvyRegionu[i % 4] + '">';
    html += fotka(region.nazev);
    html += '<span class="tile-text"><h3>' + region.nazev + '</h3><span>' + region.zeme + '</span></span>';
    html += '<span class="sr-only">, detail regionu</span>';
    html += '</a>';
    html += '<div class="region-info">';
    html += '<p><strong>' + vino.nazev + '</strong> + ' + syr.nazev + '</p>';
    html += '<p class="region-proc">' + parovani.procFunguje + '</p>';
    html += '<a href="#degustace-seznam" class="btn btn-red btn-small degustace-regionu" data-region="' + region.id + '">Degustace regionu</a>';
    html += '</div>';
    html += '</li>';
  }
  regionySeznam.innerHTML = html;

  let tlacitka = document.querySelectorAll('.degustace-regionu');
  for (let i = 0; i < tlacitka.length; i++) {
    /* nastavi filtr, na seznam degustaci pak doskroluje nastavKotvy */
    tlacitka[i].onclick = function () {
      filtrRegion.value = this.dataset.region;
      filtrDen.value = '';
      vykresliDegustace();
    };
  }
}


/* DEGUSTACE */
function htmlDegustace(akce) {
  let region = regionAkce(akce);
  let parovani = najdi(data.parovani, akce.parovaniId);
  let vino = najdi(data.vina, parovani.vinoId);
  let syr = najdi(data.syry, parovani.syrId);
  let scena = najdi(data.sceny, akce.scenaId);

  let hudba = [];
  for (let i = 0; i < akce.ucinkujiciIds.length; i++) {
    let u = najdi(data.ucinkujici, akce.ucinkujiciIds[i]);
    hudba.push('<a href="ucinkujici.html#' + u.id + '">' + u.nazev + '</a> (' + u.zanr + ')');
  }
  let prvni = najdi(data.ucinkujici, akce.ucinkujiciIds[0]);

  let html = '<li class="event degustace-karta">';
  html += '<div class="event-photo grad-wine">';
  /* degustace ma fotku sveho regionu */
  html += fotka(region.nazev);
  html += '<span class="tile-text"><strong>' + region.nazev + '</strong><span>' + kratkeDatum(akce.den) + ' · ' + akce.zacatek + '</span></span>';
  html += '</div>';

  html += '<div class="event-text">';
  html += '<h3>' + akce.nazev + '</h3>';
  html += '<ul class="event-info">';
  html += '<li><img src="images/icons/calendar.svg" alt=""><span><time datetime="' + akce.den + 'T' + akce.zacatek + '">' + hezkyDen(akce.den) + ' · ' + akce.zacatek + '</time>–' + akce.konec + '</span></li>';
  html += '<li><img src="images/icons/pin.svg" alt=""><a href="sceny.html#' + scena.id + '">' + scena.nazev + '</a></li>';
  html += '<li><img src="images/icons/wine.svg" alt=""><span>' + vino.nazev + ' + ' + syr.nazev + ' (<a href="#region-' + region.id + '">' + region.nazev + '</a>)</span></li>';
  html += '<li><img src="images/icons/music.svg" alt=""><span>hraje ' + hudba.join(', ') + '</span></li>';
  html += '</ul>';
  html += '<a href="program.html?hledat=' + encodeURIComponent(prvni.nazev) + '" class="btn btn-red btn-small">Zobrazit v programu</a>';
  html += '<button type="button" class="heart" data-id="' + akce.id + '" aria-label="Uložit do mého programu: degustace ' + region.nazev + ', ' + hezkyDen(akce.den) + ' ' + akce.zacatek + '"><img src="images/icons/heart.svg" alt=""></button>';
  html += '</div>';
  html += '</li>';
  return html;
}

function vykresliDegustace() {
  if (data == null) return;

  let akce = vsechnyDegustace();
  let html = '';
  let nalezeno = 0;

  for (let i = 0; i < akce.length; i++) {
    if (filtrRegion.value != '' && regionAkce(akce[i]).id != filtrRegion.value) continue;
    if (filtrDen.value != '' && akce[i].den != filtrDen.value) continue;
    html += htmlDegustace(akce[i]);
    nalezeno++;
  }

  if (nalezeno == 0) {
    html = '<li class="zprava">Pro tuto kombinaci není žádná degustace. Zkus jiný den nebo region.</li>';
  }

  karty.innerHTML = html;
  pocet.textContent = 'Nalezeno: ' + nalezeno + ' ' + slovoDegustace(nalezeno);
  zrusit.hidden = filtrRegion.value == '' && filtrDen.value == '';
  ulozFiltr();
  nastavSrdicka();
}


/* DETAIL REGIONU */
function ukazDetail() {
  if (data == null) return;

  let region = null;
  if (location.hash.indexOf('#region-') == 0) {
    region = najdi(data.regiony, location.hash.replace('#region-', ''));
  }
  if (region == null) {
    detail.hidden = true;
    detail.innerHTML = '';
    skocNaKotvu();
    return;
  }

  let parovani = parovaniRegionu(region.id);
  let vino = najdi(data.vina, parovani.vinoId);
  let syr = najdi(data.syry, parovani.syrId);

  let akce = [];
  let vsechny = vsechnyDegustace();
  for (let i = 0; i < vsechny.length; i++) {
    if (regionAkce(vsechny[i]).id == region.id) akce.push(vsechny[i]);
  }

  let html = '<div class="container"><div class="detail-box">';
  html += '<div class="detail-hlava">';
  html += '<h2 id="detail-nadpis" tabindex="-1">' + region.nazev + ' (' + region.zeme + ')</h2>';
  html += '<a href="#regiony" class="btn btn-border btn-small">Zavřít detail</a>';
  html += '</div>';
  html += '<p class="detail-text">' + region.charakteristika + '</p>';
  html += '<ul class="detail-fakta">';
  html += '<li><strong>Víno:</strong> ' + vino.nazev + ' (' + vino.odruda + ')</li>';
  html += '<li><strong>Sýr:</strong> ' + syr.nazev + '</li>';
  html += '<li><strong>Proč to funguje:</strong> ' + parovani.procFunguje + '</li>';
  html += '<li><strong>Doporučená hudba:</strong> ' + parovani.doporucenaHudba + '</li>';
  html += '<li><strong>Degustace regionu:</strong> ' + akce.length + '</li>';
  html += '</ul>';

  html += '<ul class="akce-seznam">';
  for (let i = 0; i < akce.length; i++) {
    html += htmlAkce(data, akce[i], 'ulozit');
  }
  html += '</ul>';
  html += '<a href="program.html?hledat=' + encodeURIComponent(region.nazev) + '" class="more">Degustace regionu v programu <img src="images/icons/arrow.svg" alt=""></a>';
  html += '</div></div>';

  detail.innerHTML = html;
  detail.hidden = false;
  nastavSrdicka();
  document.getElementById('detail-nadpis').focus({ preventScroll: true });
  detail.scrollIntoView();
}

nastavKotvy(ukazDetail);
