/* PROGRAM */
let data = null;
let vybranaAkce = null;

let filtr = document.getElementById('filtr');
let filtrDen = document.getElementById('filtr-den');
let filtrScena = document.getElementById('filtr-scena');
let filtrZanr = document.getElementById('filtr-zanr');
let filtrHledat = document.getElementById('filtr-hledat');
let seznam = document.getElementById('program-seznam');
let pocet = document.getElementById('pocet');


/* NACTENI */
nactiData().then(function (d) {
  data = d;
  document.getElementById('format-programu').textContent = data.festival.formatProgramu;
  naplnFiltry();
  obnovFiltr();

  /* PARAMETRY Z ODKAZU */
  let parametry = new URLSearchParams(location.search);
  const idAkce = parametry.get('akce');
  if (idAkce && data.program.some(a => a.id === idAkce)) {
    vybranaAkce = idAkce;
    for (const pole of polickaFiltru) pole.value = '';
  } else if (parametry.get('hledat') || parametry.get('scena') || parametry.get('den')) {
    filtrDen.value = '';
    filtrScena.value = '';
    filtrZanr.value = '';
    filtrHledat.value = '';
    if (parametry.get('hledat')) filtrHledat.value = parametry.get('hledat');
    if (parametry.get('scena')) filtrScena.value = parametry.get('scena');
    if (parametry.get('den')) filtrDen.value = parametry.get('den');
    ulozFiltr();
    /* parametr z adresy uz nepotrebujeme, dal plati ulozeny filtr */
    history.replaceState(null, '', location.pathname + location.hash);
  }

  aktualizujMoznosti();
  vykresli();
}).catch(function () {
  seznam.innerHTML = '<ul>' + chybaDat() + '</ul>';
});


/* MOZNOSTI FILTRU */
function naplnFiltry() {
  for (let i = 0; i < data.dny.length; i++) {
    let den = data.dny[i];
    filtrDen.innerHTML += '<option value="' + den.datum + '">' + hezkyDen(den.datum) + ' – ' + den.nazev.split(' – ')[1] + '</option>';
  }

  for (let i = 0; i < data.sceny.length; i++) {
    filtrScena.innerHTML += '<option value="' + data.sceny[i].id + '">' + data.sceny[i].nazev + '</option>';
  }

  for (const zanr of HUDEBNI_KATEGORIE) {
    filtrZanr.add(new Option(zanr.nazev, zanr.id));
  }
}

/* ULOZENI A OBNOVENI FILTRU */
const KLIC_FILTRU = 'gurmanfest-filtr-program';
const polickaFiltru = [filtrDen, filtrScena, filtrZanr, filtrHledat];

function ulozFiltr() {
  const stav = {};
  for (const pole of polickaFiltru) stav[pole.id] = pole.value;
  try {
    localStorage.setItem(KLIC_FILTRU, JSON.stringify(stav));
  } catch (e) {
    // Kdyz je uloziste nedostupne, filtrovani dal funguje.
  }
}

function obnovFiltr() {
  try {
    const stav = JSON.parse(localStorage.getItem(KLIC_FILTRU));
    if (!stav || typeof stav !== 'object') return;
    for (const pole of polickaFiltru) {
      const hodnota = stav[pole.id];
      if (typeof hodnota !== 'string') continue;
      if (pole.tagName === 'SELECT' && !Array.from(pole.options).some(o => o.value === hodnota)) continue;
      pole.value = hodnota;
    }
  } catch (e) {
    // Chybna nebo nedostupna ulozena data ignorujeme.
  }
}

/* FILTR */
function aktualizujFiltr() {
  if (vybranaAkce) {
    vybranaAkce = null;
    const url = new URL(location.href);
    url.searchParams.delete('akce');
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  }
  aktualizujMoznosti();
  ulozFiltr();
  vykresli();
}

filtrDen.onchange = aktualizujFiltr;
filtrScena.onchange = aktualizujFiltr;
filtrZanr.onchange = aktualizujFiltr;
filtrHledat.oninput = aktualizujFiltr;

filtr.onsubmit = function (e) {
  e.preventDefault();
};

filtr.onreset = function () {
  setTimeout(aktualizujFiltr, 0);
};


/* KONTROLA FILTRU */
function odpovidaFiltru(akce, vynechat = '') {
  if (vybranaAkce && akce.id !== vybranaAkce) return false;
  if (vynechat !== 'filtr-den' && filtrDen.value != '' && akce.den != filtrDen.value) return false;
  if (vynechat !== 'filtr-scena' && filtrScena.value != '' && akce.scenaId != filtrScena.value) return false;

  let text = akce.nazev;
  let maZanr = false;
  for (let i = 0; i < akce.ucinkujiciIds.length; i++) {
    let u = najdi(data.ucinkujici, akce.ucinkujiciIds[i]);
    text += ' ' + u.nazev;
    if (u && kategorieZanru(u.zanr).includes(filtrZanr.value)) maZanr = true;
  }
  if (vynechat !== 'filtr-zanr' && filtrZanr.value != '' && !maZanr) return false;

  if (akce.parovaniId && akce.typ != 'koncert') {
    let parovani = najdi(data.parovani, akce.parovaniId);
    text += ' ' + najdi(data.regiony, parovani.regionId).nazev;
    text += ' ' + najdi(data.vina, parovani.vinoId).nazev;
    text += ' ' + najdi(data.syry, parovani.syrId).nazev;
  }

  let hledam = filtrHledat.value.trim().toLowerCase();
  if (vynechat !== 'filtr-hledat' && hledam != '' && !text.toLowerCase().includes(hledam)) return false;

  return true;
}


/* Dostupne hodnoty se meni podle ostatnich vybranych filtru. */
function aktualizujMoznosti() {
  if (!data) return;
  const pole = [filtrDen, filtrScena, filtrZanr];
  if (vybranaAkce) {
    for (const select of pole) for (const opt of select.options) opt.disabled = false;
    return;
  }
  // Starsi nebo neplatnou kombinaci ulozenou pred aktualizaci opravime.
  if (!data.program.some(a => odpovidaFiltru(a, 'filtr-hledat'))) {
    for (const opravovane of [filtrZanr, filtrScena, filtrDen]) {
      if (!opravovane.value) continue;
      opravovane.value = '';
      if (data.program.some(a => odpovidaFiltru(a, 'filtr-hledat'))) break;
    }
  }
  for (const select of pole) {
    for (const opt of select.options) {
      if (!opt.value) { opt.disabled = false; continue; }
      const puvodni = select.value;
      select.value = opt.value;
      opt.disabled = !data.program.some(a => odpovidaFiltru(a));
      select.value = puvodni;
    }
  }
}

/* VYPIS */
function vykresli() {
  if (data == null) return;

  let html = '';
  let celkem = 0;

  for (let i = 0; i < data.dny.length; i++) {
    let den = data.dny[i];

    let akceDne = [];
    for (let j = 0; j < data.program.length; j++) {
      let akce = data.program[j];
      if (akce.den == den.datum && odpovidaFiltru(akce)) {
        akceDne.push(akce);
      }
    }
    if (akceDne.length == 0) continue;

    seradAkce(akceDne);
    celkem += akceDne.length;

    html += '<h2 class="den-nadpis">' + den.nazev + '<span>' + hezkyDen(den.datum) + ' 2027</span></h2>';
    html += '<ul class="akce-seznam">';
    for (let j = 0; j < akceDne.length; j++) {
      html += htmlAkce(data, akceDne[j], 'ulozit');
    }
    html += '</ul>';
  }

  if (celkem == 0) {
    html = '<p class="zprava">Nic jsme nenašli. Zkus zrušit některý filtr.</p>';
  }

  if (vybranaAkce) html = '<p class="zprava">Zobrazena konkrétní událost z odkazu. <button type="button" id="zobrazit-vse" class="btn btn-red btn-small">Zobrazit celý program</button></p>' + html;
  seznam.innerHTML = html;
  const zobrazitVse = document.getElementById('zobrazit-vse');
  if (zobrazitVse) zobrazitVse.onclick = function () { filtr.reset(); };
  pocet.textContent = 'Nalezeno: ' + celkem + ' ' + slovoUdalost(celkem);
  nastavSrdicka();
}

/* SKLONOVANI */
function slovoUdalost(n) {
  if (n == 1) return 'událost';
  if (n >= 2 && n <= 4) return 'události';
  return 'událostí';
}
