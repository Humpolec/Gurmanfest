/* DOPORUCOVAC */
let data = null;

let formular = document.getElementById('doporucovac');
let volbaNalada = document.getElementById('volba-nalada');
let volbaZanr = document.getElementById('volba-zanr');
let volbaNapoj = document.getElementById('volba-napoj');
let volbaSkupina = document.getElementById('volba-skupina');
let vysledky = document.getElementById('vysledky');
let pocet = document.getElementById('pocet');

let nazvyNapoju = {
  bile: 'Bílé víno',
  cervene: 'Červené víno',
  sumive: 'Šumivé víno',
  nealko: 'Nealkoholická varianta'
};


/* NACTENI */
nactiData().then(function (d) {
  data = d;
  naplnVolby();
  obnovVolby();
  document.getElementById('upozorneni').textContent = data.doporucovac.upozorneni;
  vykresli();
}).catch(function () {
  vysledky.innerHTML = '<ul>' + chybaDat() + '</ul>';
});


/* MOZNOSTI */
function naplnVolby() {
  let filtry = data.doporucovac.filtry;

  // Stejne ctyri obecne nalady pro vsechny typy doporuceni.
  const nalady = [
    { id: 'klid', nazev: 'Klid a pohoda' },
    { id: 'romantika', nazev: 'Romantická atmosféra' },
    { id: 'energie', nazev: 'Zábava a energie' },
    { id: 'tradice', nazev: 'Tradiční atmosféra' }
  ];
  for (const nalada of nalady) {
    volbaNalada.add(new Option(nalada.nazev, nalada.id));
  }
  // Kategorie jsou sdilene s programem (js/zanry.js).
  for (const zanr of HUDEBNI_KATEGORIE) {
    volbaZanr.add(new Option(zanr.nazev, zanr.id));
  }
  for (let i = 0; i < filtry.napoje.length; i++) {
    volbaNapoj.innerHTML += '<option value="' + filtry.napoje[i] + '">' + nazvyNapoju[filtry.napoje[i]] + '</option>';
  }
  for (let i = 0; i < filtry.ciloveSkupiny.length; i++) {
    let skupina = najdi(data.ciloveSkupiny, filtry.ciloveSkupiny[i]);
    volbaSkupina.innerHTML += '<option value="' + skupina.id + '">' + skupina.popis.split(' – ')[0] + '</option>';
  }
}

/* ULOZENI A OBNOVENI VOLEB */
const KLIC_DOPORUCOVACE = 'gurmanfest-filtr-doporucovac';
const polickaVoleb = [volbaNalada, volbaZanr, volbaNapoj, volbaSkupina];

function ulozVolby() {
  const stav = {};
  for (const pole of polickaVoleb) stav[pole.id] = pole.value;
  try {
    localStorage.setItem(KLIC_DOPORUCOVACE, JSON.stringify(stav));
  } catch (e) {
    // Nedostupne uloziste nema vliv na doporucovani.
  }
}

function obnovVolby() {
  try {
    const stav = JSON.parse(localStorage.getItem(KLIC_DOPORUCOVACE));
    if (!stav || typeof stav !== 'object') return;
    for (const pole of polickaVoleb) {
      const hodnota = pole === volbaNalada && stav[pole.id] === 'party' ? 'energie' : stav[pole.id];
      if (typeof hodnota !== 'string') continue;
      if (!Array.from(pole.options).some(o => o.value === hodnota)) continue;
      pole.value = hodnota;
    }
  } catch (e) {
    // Neplatny zaznam ignorujeme.
  }
}

function aktualizujVolby() {
  ulozVolby();
  vykresli();
}

volbaNalada.onchange = aktualizujVolby;
volbaZanr.onchange = aktualizujVolby;
volbaNapoj.onchange = aktualizujVolby;
volbaSkupina.onchange = aktualizujVolby;

formular.onsubmit = function (e) {
  e.preventDefault();
};

formular.onreset = function () {
  setTimeout(aktualizujVolby, 0);
};


/* Nejprve hledame presnou shodu, jinak tri nejblizsi tipy.
   Hodnotime jen preference, ktere navstevnik zvolil. */
function hodnoceniTipu(tip) {
  const zanry = new Set(tip.hudebniZanry.flatMap(kategorieZanru));
  // Hudebni kategorie overujeme i podle vystupujicich na obou akcich tipu.
  for (const id of [tip.degustaceEventId, tip.koncertEventId]) {
    const akce = najdi(data.program, id);
    if (!akce) continue;
    for (const umelecId of akce.ucinkujiciIds) {
      const umelec = najdi(data.ucinkujici, umelecId);
      if (umelec) for (const k of kategorieZanru(umelec.zanr)) zanry.add(k);
    }
  }
  const kontroly = [
    [volbaZanr.value, 40, zanry.has(volbaZanr.value)],
    [volbaNalada.value, 30, tip.nalady.includes(volbaNalada.value) || (volbaNalada.value === 'energie' && tip.nalady.includes('party'))],
    [volbaNapoj.value, 20, tip.napoje.includes(volbaNapoj.value)],
    [volbaSkupina.value, 10, tip.ciloveSkupiny.includes(volbaSkupina.value)]
  ];
  let body = 0, maximum = 0, shody = 0;
  for (const [vyber, vaha, odpovida] of kontroly) {
    if (!vyber) continue;
    maximum += vaha;
    if (odpovida) { body += vaha; shody++; }
  }
  return { body, maximum, shody, presna: body === maximum };
}


/* VYPIS TIPU */
function vykresli() {
  if (data == null) return;

  const vse = data.doporucovac.doporuceni.map((tip, index) => ({
    tip, index, skore: hodnoceniTipu(tip)
  }));
  const vybrano = polickaVoleb.some(p => p.value);
  const presne = vybrano ? vse.filter(x => x.skore.presna) : vse;
  const zaloha = vybrano && presne.length === 0;
  const vybrane = zaloha
    ? vse.sort((a, b) => b.skore.body - a.skore.body || b.skore.shody - a.skore.shody || a.index - b.index).slice(0, 3)
    : presne;
  let html = zaloha ? '<p class="zprava">Přesnou shodu jsme nenašli. Tady jsou tři nejbližší doporučení podle tvých preferencí.</p>' : '';
  let nalezeno = 0;

  for (const zaznam of vybrane) {
    let tip = zaznam.tip;
    nalezeno++;

    let parovani = najdi(data.parovani, tip.parovaniId);
    let region = najdi(data.regiony, parovani.regionId);
    let vino = najdi(data.vina, parovani.vinoId);
    let syr = najdi(data.syry, parovani.syrId);
    let degustace = najdi(data.program, tip.degustaceEventId);
    let koncert = najdi(data.program, tip.koncertEventId);

    html += '<article class="tip">';
    html += '<h2>' + tip.nazev + '</h2>';
    if (zaloha) html += '<p class="tip-proc">Shoda preferencí: ' + zaznam.skore.shody + ' z ' + polickaVoleb.filter(p => p.value).length + '. Některé tvoje požadavky se liší.</p>';
    html += '<p class="tip-proc">' + tip.proc + '</p>';
    html += '<div class="tip-parovani">';
    html += '<strong><a href="degustace.html#region-' + region.id + '">' + region.nazev + '</a> (' + region.zeme + ')</strong>';
    html += vino.nazev + ' (' + vino.odruda + ') + ' + syr.nazev + '<br>';
    html += parovani.procFunguje;
    html += '</div>';
    html += '<ul class="akce-seznam">';
    html += htmlAkce(data, degustace, 'ulozit');
    html += htmlAkce(data, koncert, 'ulozit');
    html += '</ul>';
    html += '</article>';
  }

  if (nalezeno == 0) {
    html = '<p class="zprava">Nic jsme nenašli. Zkus vybrat méně věcí, třeba jen náladu.</p>';
  }

  vysledky.innerHTML = html;
  pocet.textContent = (zaloha ? 'Nejbližší doporučení: ' : 'Našli jsme ') + nalezeno + ' ' + slovoTip(nalezeno);
  nastavSrdicka();
}

/* SKLONOVANI */
function slovoTip(n) {
  if (n == 1) return 'tip';
  if (n >= 2 && n <= 4) return 'tipy';
  return 'tipů';
}
