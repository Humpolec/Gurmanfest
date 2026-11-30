/* UCINKUJICI */
let data = null;
let strana = 1;
let naStranku = 6;

let filtr = document.getElementById('filtr');
let hledatJmeno = document.getElementById('hledat-jmeno');
let filtrZanr = document.getElementById('filtr-zanr');
let filtrDen = document.getElementById('filtr-den');
let seznam = document.getElementById('ucinkujici-seznam');
let strankovani = document.getElementById('strankovani');
let pocet = document.getElementById('pocet');
let detail = document.getElementById('detail');

/* PORADI – prvnich sest jako v mockupu, ostatni podle prvniho vystoupeni */
let naZacatku = ['artist-01', 'artist-23', 'artist-50', 'artist-11', 'artist-02', 'artist-03'];

/* PLACEHOLDER – barvy misto fotek */
let barvyKapel = ['grad-concert', 'grad-concert2', 'grad-concert3'];


/* NACTENI */
nactiData().then(function (d) {
  data = d;
  seradUcinkujici();
  naplnFiltry();

  obnovFiltr();

  /* parametry z odkazu maji prednost pred ulozenym filtrem */
  let parametry = new URLSearchParams(location.search);
  if (parametry.get('hledat') || parametry.get('zanr') || parametry.get('den')) {
    hledatJmeno.value = '';
    filtrZanr.value = '';
    filtrDen.value = '';
    strana = 1;
    if (parametry.get('hledat')) hledatJmeno.value = parametry.get('hledat');
    if (parametry.get('zanr')) nastavVyber(filtrZanr, parametry.get('zanr'));
    if (parametry.get('den')) nastavVyber(filtrDen, parametry.get('den'));
    /* parametr z adresy uz nepotrebujeme, dal plati ulozeny filtr */
    history.replaceState(null, '', location.pathname + location.hash);
  }

  vykresli();
  ukazDetail();
}).catch(function () {
  seznam.innerHTML = chybaDat();
});


/* RAZENI UCINKUJICICH */
function seradUcinkujici() {
  data.ucinkujici.sort(function (a, b) {
    let poradiA = naZacatku.indexOf(a.id);
    let poradiB = naZacatku.indexOf(b.id);
    if (poradiA != -1 || poradiB != -1) {
      if (poradiA == -1) return 1;
      if (poradiB == -1) return -1;
      return poradiA - poradiB;
    }
    let prvniA = vystoupeniUmelce(a)[0];
    let prvniB = vystoupeniUmelce(b)[0];
    let casA = prvniA.den + prvniA.zacatek + prvniA.scenaId;
    let casB = prvniB.den + prvniB.zacatek + prvniB.scenaId;
    if (casA < casB) return -1;
    if (casA > casB) return 1;
    return 0;
  });
}


/* MOZNOSTI FILTRU */
function naplnFiltry() {
  for (let i = 0; i < HUDEBNI_KATEGORIE.length; i++) {
    filtrZanr.innerHTML += '<option value="' + HUDEBNI_KATEGORIE[i].id + '">' + HUDEBNI_KATEGORIE[i].nazev + '</option>';
  }
  for (let i = 0; i < data.dny.length; i++) {
    let den = data.dny[i];
    filtrDen.innerHTML += '<option value="' + den.datum + '">' + hezkyDen(den.datum) + ' – ' + den.nazev.split(' – ')[1] + '</option>';
  }
}

/* ULOZENI FILTRU */
let klicFiltru = 'gurmanfest-filtr-ucinkujici';

function ulozFiltr() {
  ulozStav(klicFiltru, {
    hledat: hledatJmeno.value,
    zanr: filtrZanr.value,
    den: filtrDen.value,
    strana: strana
  });
}

function obnovFiltr() {
  let stav = nactiStav(klicFiltru);
  if (typeof stav.hledat == 'string') hledatJmeno.value = stav.hledat;
  nastavVyber(filtrZanr, stav.zanr);
  nastavVyber(filtrDen, stav.den);
  if (Number(stav.strana) > 0) strana = Number(stav.strana);
}

/* FILTR */
let zrusit = document.getElementById('zrusit');

function zmenaFiltru() {
  strana = 1;
  vykresli();
}

zrusit.onclick = function () {
  hledatJmeno.value = '';
  filtrZanr.value = '';
  filtrDen.value = '';
  zmenaFiltru();
  hledatJmeno.focus();
};

hledatJmeno.oninput = zmenaFiltru;
filtrZanr.onchange = zmenaFiltru;
filtrDen.onchange = zmenaFiltru;

filtr.onsubmit = function (e) {
  e.preventDefault();
};


/* VYSTOUPENI UMELCE */
function vystoupeniUmelce(umelec) {
  let akce = [];
  for (let i = 0; i < data.program.length; i++) {
    if (data.program[i].ucinkujiciIds.includes(umelec.id)) {
      akce.push(data.program[i]);
    }
  }
  return seradAkce(akce);
}

/* BEZ HACKU A CAREK */
function bezDiakritiky(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/* KONTROLA FILTRU */
function odpovidaFiltru(umelec) {
  let hledam = bezDiakritiky(hledatJmeno.value.trim());
  if (hledam != '' && !bezDiakritiky(umelec.nazev).includes(hledam)) return false;

  if (filtrZanr.value != '' && !kategorieZanru(umelec.zanr).includes(filtrZanr.value)) return false;

  if (filtrDen.value != '') {
    let akce = vystoupeniUmelce(umelec);
    let hraje = false;
    for (let i = 0; i < akce.length; i++) {
      if (akce[i].den == filtrDen.value) hraje = true;
    }
    if (!hraje) return false;
  }
  return true;
}


/* KRATKE DATUM */
function kratkeDatum(datum) {
  let d = new Date(datum + 'T12:00');
  return d.getDate() + '. ' + (d.getMonth() + 1) + '.';
}

/* TERMINY UMELCE */
function terminy(umelec) {
  let akce = vystoupeniUmelce(umelec);
  let texty = [];
  for (let i = 0; i < akce.length; i++) {
    let scena = najdi(data.sceny, akce[i].scenaId);
    texty.push(kratkeDatum(akce[i].den) + ' · ' + akce[i].zacatek + ' · ' + scena.nazev);
  }
  return texty.join('; ');
}


/* VYPIS */
function vykresli() {
  if (data == null) return;

  let nalezeni = [];
  for (let i = 0; i < data.ucinkujici.length; i++) {
    if (odpovidaFiltru(data.ucinkujici[i])) {
      nalezeni.push(data.ucinkujici[i]);
    }
  }

  zrusit.hidden = hledatJmeno.value == '' && filtrZanr.value == '' && filtrDen.value == '';

  let pocetStran = Math.ceil(nalezeni.length / naStranku);
  if (strana > pocetStran) strana = 1;
  ulozFiltr();
  let od = (strana - 1) * naStranku;
  let doKonce = Math.min(od + naStranku, nalezeni.length);

  if (nalezeni.length == 0) {
    seznam.innerHTML = '<li class="zprava">Nikoho jsme nenašli. Zkus jiné jméno nebo zruš filtr.</li>';
    pocet.textContent = 'Nalezeno: 0 účinkujících';
    strankovani.innerHTML = '';
    return;
  }

  let html = '';
  for (let i = od; i < doKonce; i++) {
    let umelec = nalezeni[i];
    let cislo = data.ucinkujici.indexOf(umelec);

    html += '<li><a href="#' + umelec.id + '" class="tile artist ' + barvyKapel[cislo % 3] + '">';
    html += fotka(umelec.nazev);
    html += '<span class="tile-text"><strong>' + umelec.nazev + '</strong>';
    html += '<span>' + umelec.zanr + ' · ' + terminy(umelec) + '</span></span>';
    html += '<span class="sr-only">, zobrazit detail</span>';
    html += '</a></li>';
  }
  seznam.innerHTML = html;

  pocet.textContent = nalezeni.length + ' ' + slovoUcinkujici(nalezeni.length) + ' · zobrazeno ' + (od + 1) + '–' + doKonce;
  vykresliStrankovani(pocetStran);
}

/* SKLONOVANI */
function slovoUcinkujici(n) {
  if (n >= 1 && n <= 4) return 'účinkující';
  return 'účinkujících';
}


/* STRANKOVANI */
function vykresliStrankovani(pocetStran) {
  if (pocetStran <= 1) {
    strankovani.innerHTML = '';
    return;
  }

  let html = '';
  if (strana > 1) {
    html += '<button type="button" data-strana="' + (strana - 1) + '">← Předchozí</button>';
  }

  let teckyPred = false;
  let teckyPo = false;
  for (let i = 1; i <= pocetStran; i++) {
    if (i == 1 || i == pocetStran || Math.abs(i - strana) <= 2) {
      if (i == strana) {
        html += '<button type="button" data-strana="' + i + '" aria-current="page" aria-label="Strana ' + i + ', aktuální">' + i + '</button>';
      } else {
        html += '<button type="button" data-strana="' + i + '" aria-label="Strana ' + i + '">' + i + '</button>';
      }
    } else if (i < strana && !teckyPred) {
      html += '<span aria-hidden="true">…</span>';
      teckyPred = true;
    } else if (i > strana && !teckyPo) {
      html += '<span aria-hidden="true">…</span>';
      teckyPo = true;
    }
  }

  if (strana < pocetStran) {
    html += '<button type="button" data-strana="' + (strana + 1) + '">Další →</button>';
  }
  strankovani.innerHTML = html;

  let tlacitka = strankovani.querySelectorAll('button');
  for (let i = 0; i < tlacitka.length; i++) {
    tlacitka[i].onclick = function () {
      strana = Number(this.dataset.strana);
      vykresli();
      document.getElementById('seznam-nadpis').scrollIntoView();
    };
  }
}


/* DETAIL */
function ukazDetail() {
  if (data == null) return;

  let umelec = najdi(data.ucinkujici, location.hash.replace('#', ''));
  if (umelec == null) {
    detail.hidden = true;
    detail.innerHTML = '';
    skocNaKotvu();
    return;
  }

  let skupina = najdi(data.ciloveSkupiny, umelec.cilovaSkupina);
  let akce = vystoupeniUmelce(umelec);

  let html = '<div class="container"><div class="detail-box">';
  html += '<div class="detail-hlava">';
  html += '<h2 id="detail-nadpis" tabindex="-1">' + umelec.nazev + '</h2>';
  html += '<a href="#seznam" class="btn btn-border btn-small">Zavřít detail</a>';
  html += '</div>';
  html += '<ul class="detail-fakta">';
  html += '<li><strong>Žánr:</strong> ' + umelec.zanr + '</li>';
  if (skupina) {
    html += '<li><strong>Pro koho:</strong> ' + skupina.popis + '</li>';
  }
  html += '<li><strong>Počet vystoupení:</strong> ' + akce.length + '</li>';
  html += '</ul>';

  html += '<ul class="akce-seznam">';
  for (let i = 0; i < akce.length; i++) {
    html += htmlAkce(data, akce[i], 'ulozit');
  }
  html += '</ul>';
  html += '<a href="program.html?hledat=' + encodeURIComponent(umelec.nazev) + '" class="more">Zobrazit v programu <img src="images/icons/arrow.svg" alt=""></a>';
  html += '</div></div>';

  detail.innerHTML = html;
  detail.hidden = false;
  nastavSrdicka();
  document.getElementById('detail-nadpis').focus({ preventScroll: true });
  detail.scrollIntoView();
}

nastavKotvy(ukazDetail);
